/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ENOSIS.
       date: 12/08/2021
    versions: 10.0.0.16
      issue: TWJ-5723
       desc: Add property not null to STANDARD_OPERATION_ID column in STG_OPERATION table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o211208c';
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
		Execute Immediate
		'UPDATE STG_OPERATION SET STANDARD_OPERATION_ID = 0 WHERE STANDARD_OPERATION_ID IS NULL';
		Execute Immediate 
		'ALTER TABLE STG_OPERATION MODIFY STANDARD_OPERATION_ID NUMBER(10,0) DEFAULT 0 NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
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