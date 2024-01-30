/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/04/2024
   versions: 10.18
      issue: 2060893
       desc: TCM>View Transactions Query : Add new elements and update field's display name in Query Builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240104f';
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
        insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1425, 'REMAINING_HANDLING_LIFE_MINUTES', 'IM_VIEW_ALLOC_INFO_GROUP', 'number', 'IM_MATERIAL_ALLOCATION.REMAINING_HANDLING_LIFE_MINUTES');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1425, 36, NULL, NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  -- Handling Life Expiration Date Field --
	  
	  BEGIN
        insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1426, 'HANDLING_LIFE_EXPIRATION_DATE', 'IM_VIEW_ALLOC_INFO_GROUP', 'date', 'IM_MATERIAL_ALLOCATION.HANDLING_LIFE_EXPIRATION_DATE');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1426, 37, NULL, NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  

	  
	  -- "Remaining Room Minutes" to be "Remaining Mechanical Life Minutes"
	
	
	  Execute Immediate
		'UPDATE Q_FIELD
		SET DISPLAY_KEY = ''REMAINING_MECHANICAL_LIFE_MINUTES''
		WHERE ID = 800';
		
		  -- "Remaining Room Minutes" to be "Remaining Mechanical Life Minutes"
	
	
	  Execute Immediate
		'UPDATE Q_FIELD
		SET DISPLAY_KEY = ''MECHANICAL_LIFE_EXPIRATION_DATE''
		WHERE ID = 814';
	  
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