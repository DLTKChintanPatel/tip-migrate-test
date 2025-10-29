/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/09/2025
   versions: 10.19.1
      issue: 2322727
       desc: Updating PLAN_APPROVAL_STATUS  = 'APPROVED' for existing database records having PLAN_NUMBER  = 0
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
  filename := 'o250409a';
  res := update_begin_step(filename, '10.19.1');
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
			EXECUTE IMMEDIATE 'UPDATE G_OPERATION_EXT SET PLAN_APPROVAL_STATUS = ''APPROVED'' WHERE PLAN_NUMBER = 0';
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