/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 07/28/2025
   versions: 10.19.5
      issue: 2009115
       desc: Add 'Which Is Not Blank' in Quick Find and Query builder for Transaction Status
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o250728a';
  res := update_begin_step(filename, '10.19.5');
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
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) 
		VALUES('459', 'WHICH_IS_NOT_BLANK', 'inOut', '(col is not null and col !s= '''')', 'text', 'F'); 
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  