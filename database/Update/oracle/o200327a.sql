/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/27/2020
   versions: 10.0.0.11
      issue: 40301
       desc: SET STG WORK ORDER STATUS IS NOT NULLABLE AND ADD DEFAULT VALUE 
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o200327a';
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
	  	
	  Execute Immediate
		'UPDATE STG_WORK_ORDER SET WORK_ORDER_STATUS = ''REL'' WHERE WORK_ORDER_STATUS IS NULL';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_WORK_ORDER MODIFY WORK_ORDER_STATUS VARCHAR2(3 CHAR) DEFAULT ''REL'' NOT NULL';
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