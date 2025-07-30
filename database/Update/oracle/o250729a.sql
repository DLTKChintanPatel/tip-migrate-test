/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Abhijit Karmakar
       date: 07/29/2025
   versions: 10.19.5
      issue: 2377804
       desc: Add "Date Completed Date" in TM > Trainig Management Management Query Builder Dropdown and Quick Find Dropdown and Grid
 */

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o250729a';
  res := update_BEGIN_step(filename, '10.19.5');
  IF res = 1 THEN
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  ELSE
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

        BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
			VALUES (1438, 'DATE_COMPLETED', 'TRAIN_CLASS_GROUP', 'date', 'TM_TRAINING_CLASS.DATE_COMPLETED', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN NULL;
        END;
        
        BEGIN
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			VALUES ('TM_CLS', 1438, 21, NULL, NULL, NULL, NULL);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN NULL;
        END;
        
        BEGIN
			INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			VALUES ('TM_CLS', 1438, 6, NULL, NULL, NULL);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN NULL;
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
