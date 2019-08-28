/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/27/2019
    versions: WEB
      issue: 37726
       desc: Add field and type_fields so inspection status can be part of the saved query
*/

insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (871, 'INSPECTION_STATUS', 'IP_GROUP', 'inspStatus', 'IP_RECORD.INSP_STATUS');

insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('IP', 12, 871, 'IP_GROUP', 'inspStatus');

insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 185, 868, 'RI_INFO_GROUP', 'inspStatus');

Insert Into SQL_UPDATE values ('m190827c', '7.10.11', GETDATE(), GETDATE());
