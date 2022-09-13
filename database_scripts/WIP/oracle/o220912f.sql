	/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg
       date: 09/12/2022
   versions: 10.0.0.17
      issue: TWJ-8319
       desc: Add new column SFE_DISABLE_CLOCK_ON_PROMPT in G_BUSINESS_UNIT_EXT table for use with new 
	         parameter to disable SFE clock on modal prompts. Populates new column with default value of 'F'.
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220912f';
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
			execute immediate 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD SFE_DISABLE_CLOCK_ON_PROMPT VARCHAR2(1 CHAR) DEFAULT 'F'';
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