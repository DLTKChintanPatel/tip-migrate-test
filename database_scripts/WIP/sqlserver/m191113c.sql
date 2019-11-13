-- change order of first two items for quick find, WR 38364

update q_type_quickfield
set q_order = 1
where q_type = 'DM'
and q_field_id = 403;

update q_type_quickfield
set q_order = 2
where q_type = 'DM'
and q_field_id = 402;