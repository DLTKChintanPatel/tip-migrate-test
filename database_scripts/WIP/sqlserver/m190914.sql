-- remove extraneous and incorrect assigned_to from NC query builder

delete
from q_type_fields
where q_field_id = 840
and q_type = 'NC';