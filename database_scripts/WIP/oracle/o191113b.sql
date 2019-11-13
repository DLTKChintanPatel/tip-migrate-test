-- change subtier supplier lookup for SM to special handling to match legacy query, WR38383

update q_field
set db_field = 'SHAND_SUBTIER_SUPP'
where id = 6;