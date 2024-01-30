/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09-13-2021
   versions: WEB
      issue: TWJ-5850
       desc: Added CMNUMBER, CM_DATE_CREATED, CM_STATUS and CM_DATE_CLOSED columns to G_MANUFACTURING_PLAN_AUDIT
 New Fields: CMNUMBER
             CM_DATE_CREATED
             CM_STATUS
			 CM_DATE_CLOSED
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210913v';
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
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CMNUMBER VARCHAR2(12 char) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CM_DATE_CREATED DATE NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CM_STATUS VARCHAR2(3 char) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CM_DATE_CLOSED DATE NULL';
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
