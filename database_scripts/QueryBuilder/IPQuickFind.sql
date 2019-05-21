delete from q_type_quickfield where q_type = 'IP';

-- Sequence Number (IPSN)
insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 532, 1);

-- Part Number
insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 524, 2);

-- Work Order
insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 537, 3);

-- Operation Code
insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 520, 4);

-- Work Center
insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 541, 5);
