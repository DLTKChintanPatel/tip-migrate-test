/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/17/2022
   versions: 10.0.0.17
      issue: TWJ-8091
       desc: Add new column IS_LOCKED in EXTERNAL_CLOCK_DATA table
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220617b';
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
			execute immediate 'ALTER TABLE EXTERNAL_CLOCK_DATA ADD IS_LOCKED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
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