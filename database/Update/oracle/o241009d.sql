/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/09/2024
   versions: 10.19
      issue: 2139877
       desc: Add "workOrderWithOpenNC" in Query builder and Conditional formatting.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o241009d';
  res := update_BEGIN_step(filename, '10.19');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	
      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) 
		VALUES(1434, 'WORK_ORDER_WITH_OPEN_NC', 'SFE_WO_GROUP', 'onlyTrueFalse', 'OFFLINE_NC_COUNT_FILTER');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
		VALUES('SFE_WO', 1434, 337, 'SFE_WO_GROUP', 'onlyTrueFalse');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  

	  
	  BEGIN
        INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('onlyTrueFalse', NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) 
		VALUES('457', 'EQUALS', 'onlyTrueFalse', 'col = ''snip''', 'choice', 'T'); 
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

      BEGIN
		INSERT INTO Q_CHOICE (op_id, q_order, q_value, display_key) VALUES('457', 1, 'T', 'TRUE');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
    
      BEGIN
		INSERT INTO Q_CHOICE (op_id, q_order, q_value, display_key)VALUES('457', 2, 'F', 'FALSE');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
		INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
		VALUES('workOrderWithOpenNC', 'SN', 'WORK_ORDER_WITH_OPEN_NC', 19, 'onlyTrueFalse');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
		INSERT INTO CONDITIONAL_OP_GROUP (NAME, QUERY)
		VALUES('onlyTrueFalse', 'select q_value as "VAL", DISPLAY_KEY as "KEY" from q_choice where OP_ID = 457');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
		INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		VALUES('EQUALS3', 'onlyTrueFalse', 'EQUALS', 'choice', 'T');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  