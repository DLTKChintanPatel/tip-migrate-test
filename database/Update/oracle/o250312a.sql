/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/12/2025
   versions: 10.19
      issue: 2323107
       desc: Updating TYPE_COST_POPUP  = 'N' for existing database records having TYPE_COST_POPUP  = 'A' as AM Cost Popup is removed
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
  filename := 'o250312a';
  res := update_begin_step(filename, '10.19');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  
	 
	  BEGIN
			EXECUTE IMMEDIATE 'UPDATE AM_TYPE SET TYPE_COST_POPUP = ''N'' WHERE TYPE_COST_POPUP = ''A''';
			EXCEPTION
				WHEN column_not_exists THEN
					NULL;
	  END;
	  	  
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	
    end;
  End If;
END;
/
EXIT;