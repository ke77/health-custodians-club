begin;

alter table public.applications
  add column academic_requirement_met boolean;

update public.applications
set academic_requirement_met = case
  when programme in ('Medicine', 'Pharmacy') then
    case
      when cgpa is not null then cgpa >= 2.50
      else cwa >= 60.00
    end
  else
    case
      when cgpa is not null then cgpa >= 2.80
      else cwa >= 65.00
    end
end;

alter table public.applications
  drop constraint applications_one_grade;

alter table public.applications
  alter column academic_requirement_met set not null;

create function public.set_application_academic_requirement_met()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.academic_requirement_met is null then
    if new.cgpa is not null then
      new.academic_requirement_met := case
        when new.programme in ('Medicine', 'Pharmacy') then new.cgpa >= 2.50
        else new.cgpa >= 2.80
      end;
    elsif new.cwa is not null then
      new.academic_requirement_met := case
        when new.programme in ('Medicine', 'Pharmacy') then new.cwa >= 60.00
        else new.cwa >= 65.00
      end;
    else
      raise exception 'An academic requirement answer is required';
    end if;
  end if;
  return new;
end;
$$;

create trigger applications_academic_requirement_before_insert
  before insert on public.applications
  for each row execute function public.set_application_academic_requirement_met();

comment on column public.applications.academic_requirement_met is
  'Applicant self-report: true when CGPA/CWA meets the programme minimum, false when below. Legacy numeric inserts are derived during deployment transition.';
comment on column public.applications.cgpa is
  'Legacy numeric grade retained for existing applications; no longer written for new applications.';
comment on column public.applications.cwa is
  'Legacy numeric grade retained for existing applications; no longer written for new applications.';

commit;
