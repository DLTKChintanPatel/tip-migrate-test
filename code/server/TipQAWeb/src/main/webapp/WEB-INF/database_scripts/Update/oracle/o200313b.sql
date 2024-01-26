/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Travis Bemann
       date: 3/13/2020
   versions: 10.0.0.07
      issue: 39006
       desc: Missing fields to add to TM_PERSONNEL_AUDIT table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200313b';
  res := update_begin_step(filename, '10.0.0.11');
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
		Execute Immediate
		'ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_MRP_TYPE VARCHAR2(12 CHAR) NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
		Execute Immediate
		'ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_ORGANIZATION VARCHAR2(10 CHAR) NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_LAST_IMPORT_DATE DATE NULL';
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

Exit;