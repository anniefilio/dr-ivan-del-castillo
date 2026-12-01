begin;
do $$
declare k uuid:='99999999-9999-4999-8999-999999999999'; r text:=repeat('a',64); s text:='2099-12-03T00:00:00.000Z';
begin
 if has_function_privilege('anon','public.agenda_google_cancel(uuid,text,text)','execute') or has_function_privilege('authenticated','public.agenda_google_cancel(uuid,text,text)','execute') then raise exception 'Public cancellation RPC'; end if;
 insert into booking_private.attempts(key,fingerprint,slot,status,provider,response) values(k,'synthetic-test',s,'confirmed','google',jsonb_build_object('reference',r));
 if public.agenda_google_cancel(k,repeat('b',64),s) then raise exception 'Wrong reference released'; end if;
 if public.agenda_google_cancel(k,r,'2099-12-04T00:00:00.000Z') then raise exception 'Wrong slot released'; end if;
 if not public.agenda_google_cancel(k,r,s) then raise exception 'Cancellation did not release'; end if;
 if exists(select 1 from booking_private.attempts where key=k and status in ('pending','unknown','confirmed')) then raise exception 'Application hold remains'; end if;
 if not public.agenda_google_cancel(k,r,s) then raise exception 'Retry not idempotent'; end if;
 insert into booking_private.attempts(key,fingerprint,slot,status,provider) values('88888888-8888-4888-8888-888888888888','later-booking',s,'pending','google');
 if not public.agenda_google_cancel(k,r,s) then raise exception 'Cancelled retry failed'; end if;
 if not exists(select 1 from booking_private.attempts where key='88888888-8888-4888-8888-888888888888' and status='pending') then raise exception 'Later booking changed'; end if;
end $$;
select 'OK: acceso privado, cancelación libera bloqueo, reintento seguro y reserva posterior intacta' as resultado;
rollback;
