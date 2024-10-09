INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(1434, 'WORK_ORDER_WITH_OPEN_NC', 'SFE_WO_GROUP', 'onlyTrueFalse', 'OFFLINE_NC_COUNT_FILTER');

INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('SFE_WO', 1434, 337, 'SFE_WO_GROUP', 'onlyTrueFalse');

Insert into Q_OP_GROUP (NAME, QUERY)
     values ('onlyTrueFalse', NULL);

Insert into Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) 
    values ('457', 'EQUALS', 'onlyTrueFalse', 'col = ''snip''', 'choice', 'T'); 
   
Insert into Q_CHOICE (op_id, q_order, q_value, display_key)
    values ('457', 2, 'T', 'TRUE');
   
Insert into Q_CHOICE (op_id, q_order, q_value, display_key)
    values ('457', 2, 'F', 'FALSE');
	
INSERT INTO CONDITIONAL_FIELD
(ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
VALUES('workOrderWithOpenNC', 'SN', 'WORK_ORDER_WITH_OPEN_NC', 19, 'onlyTrueFalse');

INSERT INTO CONDITIONAL_OP_GROUP
(NAME, QUERY)
VALUES('onlyTrueFalse', 'select q_value as "VAL", DISPLAY_KEY as "KEY" from q_choice where OP_ID = 457');

INSERT INTO CONDITIONAL_OPERATION
(ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
VALUES('EQUALS3', 'onlyTrueFalse', 'EQUALS', 'choice', 'T');