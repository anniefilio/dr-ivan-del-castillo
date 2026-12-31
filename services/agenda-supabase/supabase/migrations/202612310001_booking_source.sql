begin;
-- General arrival label of each booking (no contact data, addresses or ad IDs).
-- The booking day already exists: attempts.created_at.
alter table booking_private.attempts add column source text
  check (source in ('anuncio','google','otro_buscador','ia','redes','doctoralia','otro_sitio','directo','sin_dato'));

create function public.agenda_google_source(p_key uuid,p_source text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  update booking_private.attempts set source=p_source
    where key=p_key and provider='google' and status='confirmed' and source is null;
  return found;
end; $$;
revoke all on function public.agenda_google_source(uuid,text) from public,anon,authenticated;
grant execute on function public.agenda_google_source(uuid,text) to service_role;

-- One row per confirmed booking, for the clinic's statistics. No patient data.
-- 'liberada': cancelled or moved from Google Calendar; 'cancelada': cancelled with the patient's link.
create view booking_private.reservas_estadistica with (security_invoker=true) as
  select (created_at at time zone 'America/Mexico_City')::date as dia_reserva,
    (created_at at time zone 'America/Mexico_City')::time(0) as hora_reserva,
    (slot::timestamptz at time zone 'America/Mexico_City')::timestamp(0) as consulta,
    (slot::timestamptz at time zone 'America/Mexico_City')::date - (created_at at time zone 'America/Mexico_City')::date as dias_anticipacion,
    coalesce(source,'sin_dato') as origen,
    case when status='confirmed' then 'vigente' when response->>'status'='cancelled' then 'cancelada' else 'liberada' end as estado
  from booking_private.attempts
  where provider='google' and (status='confirmed' or (status='conflict' and response is not null));

create view booking_private.reservas_por_mes with (security_invoker=true) as
  select to_char(dia_reserva,'YYYY-MM') as mes, origen, count(*) as reservas,
    count(*) filter (where estado<>'vigente') as canceladas_o_movidas,
    round(avg(dias_anticipacion),1) as dias_anticipacion_promedio
  from booking_private.reservas_estadistica group by 1,2;
revoke all on booking_private.reservas_estadistica, booking_private.reservas_por_mes from public,anon,authenticated;
commit;
