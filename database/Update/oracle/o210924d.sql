/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Alter the colums CONDITIONAL_FORMAT_ID in CONDITIONAL_FORMAT table as not null
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	already_not_null EXCEPTION;
	PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o210924d';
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
		BEGIN
			execute immediate 'ALTER TABLE CONDITIONAL_FORMAT MODIFY CONDITIONAL_FORMAT_ID NOT NULL';
		EXCEPTION
		  WHEN already_not_null THEN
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