/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/09/2025
   versions: 10.19.2
      issue: 2362178
       desc: Add "Host Last Import Date" in SM > Supplier Management Query Builder Dropdown and Quick Find Dropdown
 */

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o250509a';
  res := update_BEGIN_step(filename, '10.19.2');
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
            VALUES (1437, 'HOST_LAST_IMPORT_DATE', 'SUPPLIER_INFO_GROUP', 'date', 'G_VENDOR.HOST_LAST_IMPORT_DATE', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN NULL;
        END;
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
            VALUES ('SM', 1437, 140, 'SUPPLIER_INFO_GROUP', 'date', null, null);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN NULL;
        END;
        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
            VALUES ('SM', 1437, 14, null, null);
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
