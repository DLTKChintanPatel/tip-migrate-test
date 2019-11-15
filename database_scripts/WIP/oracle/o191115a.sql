-- Add two fields to query builder for RI, WR 38336

delete from q_type_fields
where q_type = 'RI'
and q_field_id in (342, 161);

insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  12, 342, 'RI_INFO_GROUP', 'text');        -- ASSIGNED TO
insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 112, 161, 'RI_INFO_GROUP', 'date');        -- DATE SOURCE INSPECTION DUE
