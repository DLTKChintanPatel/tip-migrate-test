/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/19/2021
   versions: WEB
      issue: TWJ-5850
       desc: Drop CMNUMBER, CM_DATE_CREATED, CM_STATUS and CM_DATE_CLOSED columns from G_MANUFACTURING_PLAN_AUDIT and add CM_RECORD_PK
 New Fields: CM_RECORD_PK
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211019f';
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
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT DROP COLUMN CMNUMBER';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT DROP COLUMN CM_DATE_CREATED';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT DROP COLUMN CM_STATUS';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT DROP COLUMN CM_DATE_CLOSED';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	  	BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CM_RECORD_PK NUMBER(10,0) NULL';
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
