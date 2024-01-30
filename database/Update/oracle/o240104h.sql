/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/04/2024
   versions: 10.18
      issue: 2062075
       desc: Add new Coditional Format Fields, add new Fields and rename Display Name in Query Builder Dropdown for Inventory Master
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240104h';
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

     -- "Remaining Room Minutes" to be "Remaining Mechanical Life Minutes"
	
	  Execute Immediate
		'UPDATE Q_FIELD
		SET DISPLAY_KEY = ''REMAINING_MECHANICAL_LIFE_MINUTES''
		WHERE ID = 764';

	-- Remaining Handling Life Minutes --
	
      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (1427, 'REMAINING_HANDLING_LIFE_MINUTES', 'TCM_INFO_GROUP', 'number', 'TCM_INVENTORY.REMAINING_HANDLING_LIFE_MINUTES');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 1427, 32, 'TCM_INFO_GROUP', NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  -- Storage Life Expiration Date Field --
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (1428, 'STORAGE_LIFE_EXPIRATION_DATE', 'TCM_INFO_GROUP', 'date', 'TCM_INVENTORY.STORAGE_LIFE_EXPIRATION_DATE');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 1428, 33, 'TCM_INFO_GROUP', NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

      -- Conditional Formatting --

      BEGIN
		INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('storageLifeExpirationDate', 'TCM_INVENTORY_MASTER', 'STORAGE_LIFE_EXPIRATION_DATE', 3, 'tcmDate');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
    
      BEGIN
		INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('remainingHandlingLifeMinutes', 'TCM_INVENTORY_MASTER', 'REMAINING_HANDLING_LIFE_MINUTES', 4, 'numeric');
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