-- 할 일 앱: 가족 코드로 기기 연결 (index.html의 🔗 부분과 짝)
-- 표에는 앱에서 암호로 잠근 글자만 들어와요. 코드 자체도, 아이 이름도 서버는 모름. 표는 직접 못 읽고 아래 함수 3개로만 씀
create table public.dr_sync (
  id text primary key check (id ~ '^[0-9a-f]{64}$'),
  data text not null check (length(data) <= 600000),
  rev bigint not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.dr_sync enable row level security;
revoke all on public.dr_sync from public, anon, authenticated;

create function public.dr_new(p_id text, p_data text) returns bigint
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.dr_sync) >= 200 then raise exception 'full'; end if;
  insert into public.dr_sync (id, data) values (p_id, p_data);
  return 1;
end $$;

-- rev가 같으면 data 없이 돌려줘서 주고받는 양을 줄여요. 없는 코드면 null
create function public.dr_get(p_id text, p_rev bigint) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('rev', rev, 'data', case when rev = p_rev then null else data end)
  from public.dr_sync where id = p_id
$$;

-- 그 사이 다른 기기가 먼저 올렸으면(rev가 다르면) null → 앱이 다시 받아서 합쳐요
create function public.dr_put(p_id text, p_rev bigint, p_data text) returns bigint
language sql volatile security definer set search_path = '' as $$
  update public.dr_sync set data = p_data, rev = rev + 1, updated_at = now()
  where id = p_id and rev = p_rev returning rev
$$;

revoke execute on function public.dr_new(text, text), public.dr_get(text, bigint), public.dr_put(text, bigint, text) from public, anon, authenticated;
grant execute on function public.dr_new(text, text), public.dr_get(text, bigint), public.dr_put(text, bigint, text) to anon;
