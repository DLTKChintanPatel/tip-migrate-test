/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/08/2020
   versions: 10.0.0.12
      issue: TQ-2296
       desc: Change unique index of SFE_WORK_ORDER_PRIORITY table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o200508a';
  res := update_begin_step(filename, '10.0.0.12');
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
	    Execute Immediate 'DROP INDEX SFE_WORK_ORDER_PRIORITY001';
    EXCEPTION
      WHEN object_not_exists THEN
        NULL;
    END;
	  
	  BEGIN
	    Execute Immediate 'CREATE UNIQUE INDEX SFE_WORK_ORDER_PRIORITY001 ON SFE_WORK_ORDER_PRIORITY (PRIORITY,BUSINESS_UNIT)';
	  EXCEPTION
	    WHEN object_exists THEN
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