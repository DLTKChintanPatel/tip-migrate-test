delete from q_type_quickfield where q_type = 'SN_TC';

-- Upper Part Number
insert into q_type_quickfield (q_type, q_field_id, q_order) values('SN_TC', 697, 1);

-- Upper Serial Number
insert into q_type_quickfield (q_type, q_field_id, q_order) values('SN_TC', 698, 2);

-- Lower Part Number
insert into q_type_quickfield (q_type, q_field_id, q_order) values('SN_TC', 725, 3);

-- Lower Serial Number
insert into q_type_quickfield (q_type, q_field_id, q_order) values('SN_TC', 726, 4);