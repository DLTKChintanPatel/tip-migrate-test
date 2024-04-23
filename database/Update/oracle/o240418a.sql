/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 04/18/2024
   versions: 10.18.1
      issue: 2068604
       desc: Deleting Rows from G_SERIAL_ASSIGN and G_SERIAL_ASSIGN_AUDIT that have SERIALNUM set to NULL.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
	
BEGIN
  filename := 'o240418a';
  res := update_begin_step(filename, '10.18.1');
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
	  
	  -- G_SERIAL_ASSIGN
	  DELETE FROM G_SERIAL_ASSIGN WHERE SERIALNUM IS NULL OR SERIALNUM = '';
	
	
	  -- G_SERIAL_ASSIGN_AUDIT
	  DELETE FROM G_SERIAL_ASSIGN_AUDIT WHERE SERIALNUM IS NULL OR SERIALNUM = '';	

		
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