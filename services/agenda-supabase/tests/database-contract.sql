-- Run only after the two reviewed migrations. Synthetic records are rolled back.
begin;
do $$
declare
  k uuid := '00000000-0000-4000-8000-000000000001';
  k2 uuid := '00000000-0000-4000-8000-000000000002';
  slot text := (date_trunc('hour',now())+interval '2 days')::text;
  ref text := repeat('a',64);
  state jsonb;
begin
  if not (select relrowsecurity from pg_class where oid='booking_private.attempts'::regclass) then raise exception 'RLS disabled'; end if;
  if has_schema_privilege('anon','booking_private','USAGE') or has_table_privilege('anon','booking_private.attempts','SELECT') then raise exception 'Anonymous access'; end if;
  if has_function_privilege('anon','public.agenda_google_release(uuid,text)','EXECUTE') then raise exception 'Anonymous RPC access'; end if;
  if not has_function_privilege('service_role','public.agenda_google_attempt(uuid,text,text,boolean)','EXECUTE') then raise exception 'Missing server RPC access'; end if;
  state := public.agenda_google_attempt(k,'synthetic-fingerprint',slot,false);
  if state->>'state'<>'new' then raise exception 'Expected new'; end if;
  state := public.agenda_google_attempt(k,'synthetic-fingerprint',slot,true);
  if state->>'state'<>'claimed' then raise exception 'Expected claim'; end if;
  state := public.agenda_google_attempt(k2,'synthetic-second',slot,true);
  if state->>'state'<>'unknown' then raise exception 'Duplicate slot allowed'; end if;
  if not public.agenda_finish(k,'confirmed',jsonb_build_object('status','confirmed','reference',ref,'start',slot)) then raise exception 'Expected confirmation'; end if;
  state := public.agenda_google_attempt(k,'synthetic-fingerprint',slot,true);
  if state->>'state'<>'confirmed' then raise exception 'Idempotent replay failed'; end if;
  if jsonb_array_length(public.agenda_google_candidates((slot::timestamptz at time zone 'America/Mexico_City')::date))<1 then raise exception 'Missing Google candidate'; end if;
  if public.agenda_google_release(k,'wrong-reference') then raise exception 'Released wrong reference'; end if;
  if not public.agenda_google_release(k,ref) then raise exception 'Release failed'; end if;
  state := public.agenda_google_attempt(k2,'synthetic-second',slot,true);
  if state->>'state'<>'claimed' then raise exception 'Cancelled slot not reclaimed'; end if;
  perform public.agenda_finish(k2,'unknown',null);
  if public.agenda_google_release(k2,ref) then raise exception 'Released uncertain attempt'; end if;
end; $$;
rollback;
select 'OK: RLS, permisos, bloqueo, idempotencia y liberación; datos de prueba revertidos' as resultado;
