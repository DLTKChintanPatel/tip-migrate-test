delete from q_type_quickfield where q_type = 'TM_PTS';

-- Login ID
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PTS', 653, 1);

-- Personnel ID
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PTS', 654, 2);

-- Skill Level
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PTS', 696, 3);

-- Date Skill Expires
insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PTS', 691, 4);
