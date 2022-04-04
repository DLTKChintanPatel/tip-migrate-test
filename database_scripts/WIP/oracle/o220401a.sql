/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 04/01/2022
   versions: 10.0.0.17
      issue: TWJ-7690
       desc: set default value for HOST_LAST_IMPORT_DATE of STG_GT_TST_STATION table
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o220401a';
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
        execute immediate 
		'UPDATE STG_GT_TST_STATION SET HOST_LAST_IMPORT_DATE = SYSDATE WHERE HOST_LAST_IMPORT_DATE IS NULL';

        BEGIN
			execute immediate 'ALTER TABLE STG_GT_TST_STATION MODIFY HOST_LAST_IMPORT_DATE DEFAULT SYSDATE';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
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