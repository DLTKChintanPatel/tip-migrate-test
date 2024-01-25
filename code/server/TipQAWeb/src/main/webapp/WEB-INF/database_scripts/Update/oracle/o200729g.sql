/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/29/2020
   versions: 10.0.0.14
      issue: TWJ-92
       desc: DROP ELEMENT_SPEC_INPUT_TYPE AND ELEMENT_SPEC_INPUT_VALUE COLUMN from SN_CUSTOM_DATA
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200729g';
  res := update_begin_step(filename, '10.0.0.14');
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
		  Execute Immediate 'ALTER TABLE SN_CUSTOM_DATA DROP COLUMN ELEMENT_SPEC_INPUT_TYPE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;

		BEGIN
		  Execute Immediate 'ALTER TABLE SN_CUSTOM_DATA DROP COLUMN ELEMENT_SPEC_INPUT_VALUE';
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