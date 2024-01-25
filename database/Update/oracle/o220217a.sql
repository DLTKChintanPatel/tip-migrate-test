/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/17/2022
    versions: 10.0.0.17
      issue: TWJ-7570
       desc: Change length from 100 to 250 of G_INTERFACE_PROFILE.DB_CONN_URL
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
 
BEGIN
  filename := 'o220217a';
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
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_INTERFACE_PROFILE MODIFY DB_CONN_URL VARCHAR2(250 CHAR)';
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
Exit;