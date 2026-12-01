begin;
-- Separate Google holds from the legacy provider; no contact data is added.
alter table booking_private.attempts add column provider text not null default 'docplanner'
  check (provider in ('docplanner','google'));

create function public.agenda_google_attempt(p_key uuid, p_fingerprint text, p_slot text, p_claim boolean)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare result jsonb;
begin
  -- Reuse the existing transaction lock and the cross-provider unique slot index.
  result := public.agenda_attempt(p_key,p_fingerprint,p_slot,p_claim);
  if result->>'state'='claimed' then
    update booking_private.attempts set provider='google' where key=p_key and status='pending';
  end if;
  return result;
end; $$;

create function public.agenda_google_candidates(p_date date) returns jsonb
language sql security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('key',key,'slot',slot,'reference',response->>'reference')),'[]'::jsonb)
  from booking_private.attempts
  where provider='google' and status='confirmed'
    and (slot::timestamptz at time zone 'America/Mexico_City')::date=p_date
    and slot::timestamptz > now();
$$;

create function public.agenda_google_release(p_key uuid,p_reference text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  -- Only the server calls this after verifying cancellation/move AND free/busy.
  -- Pending/unknown attempts never become available through reconciliation.
  update booking_private.attempts set status='conflict'
  where key=p_key and provider='google' and status='confirmed'
    and response->>'reference'=p_reference;
  return found;
end; $$;

revoke all on function public.agenda_google_attempt(uuid,text,text,boolean) from public,anon,authenticated;
revoke all on function public.agenda_google_candidates(date) from public,anon,authenticated;
revoke all on function public.agenda_google_release(uuid,text) from public,anon,authenticated;
grant execute on function public.agenda_google_attempt(uuid,text,text,boolean) to service_role;
grant execute on function public.agenda_google_candidates(date) to service_role;
grant execute on function public.agenda_google_release(uuid,text) to service_role;
commit;
