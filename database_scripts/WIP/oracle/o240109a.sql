/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/09/2024
   versions: 10.18
      issue: 2016681
       desc: Add Location as new query builder field for View Allocation screen.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240109a';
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
	
      BEGIN
        insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (1429, 'LOCATION', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.LOCATION', 'F');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1429, 38, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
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