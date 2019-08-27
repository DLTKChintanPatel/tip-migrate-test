-- 37726 Add field and type_fields so inspection status can be part of the saved query

insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (871, 'INSPECTION_STATUS', 'IP_GROUP', 'inspStatus', 'IP_RECORD.INSP_STATUS');

insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('IP', 12, 871, 'IP_GROUP', 'inspStatus');

insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 185, 868, 'RI_INFO_GROUP', 'inspStatus');
