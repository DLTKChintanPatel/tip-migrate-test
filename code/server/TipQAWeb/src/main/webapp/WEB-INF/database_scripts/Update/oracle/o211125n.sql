/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index for tables, RI_DATE_CODE, RI_FIRST_ARTICLE, and RI_NUM_RESULT
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125n';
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
		--RI_DATE_CODE
		BEGIN
			execute immediate 'CREATE INDEX RI_DATE_CODE004 ON RI_DATE_CODE (BUSINESS_UNIT, LOT_CODE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--RI_FIRST_ARTICLE
		BEGIN
			execute immediate 'CREATE INDEX RI_FIRST_ARTICLE03 ON RI_FIRST_ARTICLE (BUSINESS_UNIT, RISN)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--RI_NUM_RESULT
		BEGIN
			execute immediate 'CREATE INDEX RI_NUM_RESULT003 ON RI_NUM_RESULT (BUSINESS_UNIT, CRIT_CODE, RISN, CRIT_SN, SERIAL_NUM, PIECE, MEASUREMENT_TYPE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--RI_NUM_RESULT
		BEGIN
			execute immediate 'CREATE INDEX RI_NUM_RESULT004 ON RI_NUM_RESULT (BUSINESS_UNIT, RISN)';
		EXCEPTION
		  WHEN object_exists THEN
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