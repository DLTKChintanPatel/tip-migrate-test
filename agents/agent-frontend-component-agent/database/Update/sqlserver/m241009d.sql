/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/09/2024
   versions: 10.19
      issue: 2139877
       desc: Add "workOrderWithOpenNC" in Query builder and Conditional formatting.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm241009d'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
	BEGIN
		PRINT 'skipped ' + @filename 
		RETURN
	END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

		SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1434;
		IF @cnt < 1
		BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) 
			VALUES(1434, 'WORK_ORDER_WITH_OPEN_NC', 'SFE_WO_GROUP', 'onlyTrueFalse', 'OFFLINE_NC_COUNT_FILTER');
		END;

		SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SFE_WO' AND Q_FIELD_ID = 1434;
		IF @cnt < 1
		BEGIN
			INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
			VALUES('SFE_WO', 1434, 337, 'SFE_WO_GROUP', 'onlyTrueFalse');
		END;

		SELECT @cnt = COUNT(1) FROM Q_OP_GROUP WHERE name = 'onlyTrueFalse';
		if @cnt < 1
		BEGIN
			INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('onlyTrueFalse', NULL);
		END;

		SELECT @cnt = count(1) FROM q_operation WHERE id = '457';
		if @cnt < 1
		BEGIN
			INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) 
			VALUES('457', 'EQUALS', 'onlyTrueFalse', 'col = ''snip''', 'choice', 'T'); 
		END;
		   
		SELECT @cnt = count(1) FROM Q_CHOICE WHERE OP_ID = '457' AND Q_VALUE = 'T';
		if @cnt < 1
		BEGIN
			INSERT INTO Q_CHOICE (op_id, q_order, q_value, display_key) VALUES('457', 1, 'T', 'TRUE');
		END;
		
		SELECT @cnt = count(1) FROM Q_CHOICE WHERE OP_ID = '457' AND Q_VALUE = 'F';
		if @cnt < 1
		BEGIN
			INSERT INTO Q_CHOICE (op_id, q_order, q_value, display_key)VALUES('457', 2, 'F', 'FALSE');
		END;
			
		SELECT @cnt = count(1) FROM CONDITIONAL_FIELD WHERE ID = 'workOrderWithOpenNC' AND MODULE_TYPE = 'SN';
	    if @cnt < 1
	    BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
			VALUES('workOrderWithOpenNC', 'SN', 'WORK_ORDER_WITH_OPEN_NC', 19, 'onlyTrueFalse');
		END;

		SELECT @cnt = count(1) FROM CONDITIONAL_OP_GROUP WHERE NAME = 'onlyTrueFalse';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OP_GROUP (NAME, QUERY)
			VALUES('onlyTrueFalse', 'select q_value as "VAL", DISPLAY_KEY as "KEY" from q_choice where OP_ID = 457');
		END;

		SELECT @cnt = count(1) FROM CONDITIONAL_OPERATION WHERE id = 'EQUALS3' AND OP_GROUP_NAME = 'onlyTrueFalse';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
			VALUES('EQUALS3', 'onlyTrueFalse', 'EQUALS', 'choice', 'T');
		END;
		
		-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO