/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ENOSIS.
       date: 11/19/2021
    versions: 10.0.0.16
      issue: TWJ-2377
       desc: Empty script file to track whether AM type UI Config layout is updated or not through DB Updater
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  
BEGIN
  filename := 'o211119a';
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
	
    -- Empty script file to track whether AM type UI Config layout is updated or not through DB Updater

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