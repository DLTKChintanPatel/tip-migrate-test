/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: mwi
       date: 09/29/2021
   versions: 10.0.0.16
      issue: TWJ-5612
       desc: Update VALUE_ALLOWED for which is blank fields 
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
BEGIN
  filename := 'o210929d';
  res := update_begin_step(filename, '10.0.0.16');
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
		
		UPDATE CONDITIONAL_OPERATION SET VALUE_ALLOWED = 'F' WHERE ID = 'ISBLANK' and OP_GROUP_NAME = 'ncStatus';
		UPDATE CONDITIONAL_OPERATION SET VALUE_ALLOWED = 'F' WHERE ID = 'ISBLANK1' and OP_GROUP_NAME = 'caStatus';
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;