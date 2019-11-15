-- add field for query builder for DM. WR 38366

insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (873, 'PRODUCT_SUBGROUP', 'DOC_GROUP', 'text', 'DM_DOCUMENT.PRODUCT_SUBGROUP');

delete from q_type_fields
where q_type = 'DM'
and q_field_id = 873;

insert into q_type_fields (q_type, q_order, q_field_id) values('DM', 26, 873);