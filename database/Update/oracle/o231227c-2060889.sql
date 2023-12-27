/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/27/2023
   versions: 10.18
      issue: 2060889
       desc: TCM>View Transactions Query : Add new elements and update field's display name in Query Builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o231227c';
  res := update_BEGIN_step(filename, '10.18');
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

	-- Remaining Handling Life Minutes --
	
      BEGIN
        insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1422, 'REMAINING_HANDLING_LIFE_MINUTES', 'TCM_VIEW_TRANS_INFO_GROUP', 'number', 'TCM_TRANSACTION.REMAINING_HANDLING_LIFE_MINUTES');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM_VIEW_TRANS', 1422, 26, NULL, NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  -- Handling Life Expiration Date Field --
	  
	  BEGIN
        insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1423, 'HANDLING_LIFE_EXPIRATION_DATE', 'TCM_VIEW_TRANS_INFO_GROUP', 'date', 'IM_MATERIAL_ALLOCATION.MAT_HANDLING_LIFE_EXP_DATE');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM_VIEW_TRANS', 1423, 27, NULL, NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  
	  -- Mechanical Life Expiration Date --
	  
	  BEGIN
        insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1424, 'MECHANICAL_LIFE_EXPIRATION_DATE', 'TCM_VIEW_TRANS_INFO_GROUP', 'date', 'TCM_TRANSACTION.ROOM_TEMP_EXPIRATION');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM_VIEW_TRANS', 1424, 28, NULL, NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  -- "Remaining Room Minutes" to be "Remaining Mechanical Life Minutes"
	
	
	  Execute Immediate
		'UPDATE Q_FIELD
		SET DISPLAY_KEY = ''REMAINING_MECHANICAL_LIFE_MINUTES''
		WHERE ID = 779';
	  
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