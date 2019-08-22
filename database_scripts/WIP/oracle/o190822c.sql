-- change fields for tool number to use uppercase for QB queries.

update q_field
set force_upper = 'T'
where id in (237, 542, 614, 769);