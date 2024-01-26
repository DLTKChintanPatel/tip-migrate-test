/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ENOSIS.
       date: 11/01/2021
    versions: 10.0.0.16
      issue: TWJ-6113
       desc: Add property not null to QUANTITY column in STG_SERIAL_NUM table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o211101a';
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
		'UPDATE STG_SERIAL_NUM SET QUANTITY = 1 WHERE QUANTITY IS NULL';
		Execute Immediate 
		'ALTER TABLE STG_SERIAL_NUM MODIFY QUANTITY NUMBER(14,4) DEFAULT 1 NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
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