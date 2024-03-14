/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/14/2021
   versions: 10.0.0.16
      issue: TWJ-6426
       desc: Update CA_TYPE_EXT, CA_TYPE_EXT_HIST set FORCE_ACTION_DUE_DATE to F for NULL data
			 Update CA_TYPE_EXT, CA_TYPE_EXT_HIST modify FORCE_ACTION_DUE_DATE to NOT NULL
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	record_exists number := 0;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	already_not_null EXCEPTION;
	PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o211214a';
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
		--CA_TYPE_EXT
		BEGIN
			execute immediate 'UPDATE CA_TYPE_EXT SET FORCE_ACTION_DUE_DATE = ''F'' WHERE FORCE_ACTION_DUE_DATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE CA_TYPE_EXT MODIFY FORCE_ACTION_DUE_DATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;
		
		
		--CA_TYPE_EXT_HIST
		BEGIN
			execute immediate 'UPDATE CA_TYPE_EXT_HIST SET FORCE_ACTION_DUE_DATE = ''F'' WHERE FORCE_ACTION_DUE_DATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE CA_TYPE_EXT_HIST MODIFY FORCE_ACTION_DUE_DATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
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