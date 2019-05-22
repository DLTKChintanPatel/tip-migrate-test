delete from q_type_quickfield where q_type = 'TM_CLS';

--Class ID
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 670, 1);

--Course ID
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 671, 2);

--Skill Level
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 672, 3);

--Training Location
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 677, 4);

--Instructor ID
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 678, 5);
