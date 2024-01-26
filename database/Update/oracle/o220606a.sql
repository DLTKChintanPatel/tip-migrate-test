/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 06/06/2022
   versions: 10.0.0.17
      issue: TWJ-8037
       desc: Update any legacy GT Screen Layout Preferences that differ from available layouts in WEB
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
BEGIN
  filename := 'o220606a';
  res := update_begin_step(filename, '10.0.0.17');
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

        execute immediate 
		'UPDATE GT_TYPE SET MAINT_SCREEN = 0 WHERE MAINT_SCREEN NOT IN (0, 5)';
		execute immediate 
		'UPDATE GT_TYPE SET MAINT_SCREEN = 0 WHERE MAINT_SCREEN IS NULL';
		execute immediate 
		'UPDATE GT_TYPE_HIST SET MAINT_SCREEN = 0 WHERE MAINT_SCREEN NOT IN (0, 5)';
		execute immediate 
		'UPDATE GT_TYPE_HIST SET MAINT_SCREEN = 0 WHERE MAINT_SCREEN IS NULL';

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    end;
  End If;	 
END;
/
Exit;