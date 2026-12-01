begin;
create function public.agenda_google_cancel(p_key uuid,p_reference text,p_slot text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare prior booking_private.attempts%rowtype;
begin
  perform pg_catalog.pg_advisory_xact_lock(7701112026);
  select * into prior from booking_private.attempts where key=p_key for update;
  if not found or prior.provider<>'google' or prior.slot<>p_slot then return false; end if;
  if prior.status='conflict' and prior.response->>'reference'=p_reference then return true; end if;
  if prior.status not in ('pending','unknown','confirmed') then return false; end if;
  if prior.response is not null and prior.response->>'reference' is distinct from p_reference then return false; end if;
  -- The server must verify Google status=cancelled before calling. Other busy events
  -- remain protected by FreeBusy; this row must no longer hold a cancelled booking.
  update booking_private.attempts set status='conflict',response=jsonb_build_object('status','cancelled','reference',p_reference)
    where key=p_key;
  return true;
end; $$;
revoke all on function public.agenda_google_cancel(uuid,text,text) from public,anon,authenticated;
grant execute on function public.agenda_google_cancel(uuid,text,text) to service_role;
commit;
