/*
   Quality Database Modification SQL Script
      Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/01/2020
   versions: 10.0.0.12
      issue: TQ-2573
       desc: Add QTY_RETURNED to support Oracle interface Returns functionality And add PROJECT_ID and TASK_ID to 
			 Stg Receiver
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200501a';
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
		Execute Immediate 'ALTER TABLE RI_PO_DISTRIBUTIONS ADD QTY_RETURNED NUMBER(14, 4)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  Execute Immediate 'ALTER TABLE STG_RECEIVER MODIFY TRANSACTION_TYPE VARCHAR2(20 CHAR)';
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_RECEIVER ADD TASK_ID NUMBER(10,0)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_RECEIVER ADD PROJECT_ID NUMBER(10,0)';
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