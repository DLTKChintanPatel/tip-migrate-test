-- Add the split_from_nc field to query builder for nc

insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (828, 'SPLIT_FROM_NC_NUMBER', 'NC_INFO_GROUP', 'text', 'NONCONFORM.SPLIT_FROM_NC');

insert into q_type_fields (q_type, q_order, q_field_id) values('NC', 92, 828);
