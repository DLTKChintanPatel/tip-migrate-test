/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/13/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_OPERATION table
 New Fields: HOST_LAST_MODIFIED_DATE, HOST_LAST_IMPORT_DATE
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200214c';
  res := update_begin_step(filename, '10.0.0.10');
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
		'ALTER TABLE STG_OPERATION RENAME COLUMN ORGANIZATION_ID TO HOST_ORGANIZATION';

		BEGIN
		  Execute Immediate 'ALTER TABLE STG_OPERATION DROP COLUMN DATE_MODIFIED';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_OPERATION DROP COLUMN WHO_MODIFIED';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_OPERATION DROP COLUMN LAST_UPDATE_DATE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  execute immediate 
		  'ALTER TABLE STG_OPERATION ADD HOST_LAST_MODIFIED_DATE DATE';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	    END;
		
		BEGIN
		  execute immediate 
		  'ALTER TABLE STG_OPERATION ADD HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	    EXCEPTION
	    WHEN column_exists THEN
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




