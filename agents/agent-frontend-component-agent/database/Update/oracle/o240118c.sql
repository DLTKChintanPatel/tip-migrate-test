/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/18/2024
   versions: 10.18
   issue: 2059249
   desc: Dropping Tables that has no hbm file
*/

DECLARE
  filename varchar(10);
  res NUMBER;
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
  filename := 'o240118c';
  res := update_begin_step(filename, '10.18');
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
			EXECUTE IMMEDIATE 'DROP TABLE SFE_RECORD_TOOLS';
			EXCEPTION
				WHEN table_not_exists THEN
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
