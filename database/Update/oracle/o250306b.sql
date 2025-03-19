/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/06/2025
   versions: 10.19
      issue: 2324826
       desc: Updating OP_GROUP_NAME to 'text' in CONDITIONAL_FIELD table where  ID = 'caPriority' AND MODULE_TYPE = 'CA'
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
  filename := 'o250306b';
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
			EXECUTE IMMEDIATE 'UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = ''text'' WHERE ID = ''caPriority'' AND MODULE_TYPE = ''CA''';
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