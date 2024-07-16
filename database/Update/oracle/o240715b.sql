/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 07/15/2024
   versions: 10.18.3
      issue: 2134421
       desc: Alter the values of ALLOW_EDIT_DISP_TASK_INSTRUCTIONS column in NC_PWADMIN table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
  filename := 'o240715b';
  res := update_begin_step(filename, '10.18.3');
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
			EXECUTE IMMEDIATE '
			  UPDATE NC_PWADMIN
			  SET ALLOW_EDIT_DISP_TASK_INSTRUCTIONS = CASE 
														WHEN ALLOW_EDIT_DISP_TASK_INSTRUCTIONS = ''T'' THEN ''F''
														WHEN ALLOW_EDIT_DISP_TASK_INSTRUCTIONS = ''F'' THEN ''T''
														WHEN ALLOW_EDIT_DISP_TASK_INSTRUCTIONS IS NULL THEN ''T''
													 END
			  WHERE ALLOW_EDIT_DISP_TASK_INSTRUCTIONS IN (''T'', ''F'') OR ALLOW_EDIT_DISP_TASK_INSTRUCTIONS IS NULL';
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