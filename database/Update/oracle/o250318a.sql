/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: ENOSIS.
       date: 03/18/2025
    versions: 10.19
      issue: 2319932
       desc: Empty script file to migrate Nc Types imported in MBU Bu to Child Bu through DB Updater. All changes are in DBUpdater code base.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  
BEGIN
  filename := 'o250318a';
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
	
    -- Empty script file to migrate Nc Types imported in MBU Bu to Child Bu through DB Updater. All changes are in DBUpdater code base.

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
Exit;