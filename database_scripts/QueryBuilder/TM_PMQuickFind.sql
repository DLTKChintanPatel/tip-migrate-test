delete from q_type_quickfield where q_type = 'TM_PM';

-- Login ID
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 653, 1);

-- Personnel ID
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 654, 2);

-- Supervisor
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 658, 3);

-- Job Code
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 660, 4);

-- Work Center
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 666, 5);