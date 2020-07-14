/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 07/14/2020
   versions: 10.0.0.14
      issue: TWJ-216
       desc: Add APPLIES_TO_TC and APPLIES_TO_MFG_PLAN fields to G_OPERATION
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200713f';
  res := update_begin_step(filename, '10.0.0.14');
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
      Execute Immediate 'ALTER TABLE G_OPERATION ADD APPLIES_TO_TC VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
      Execute Immediate 'ALTER TABLE G_OPERATION ADD APPLIES_TO_MFG_PLAN VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE G_OPERATION_HIST ADD APPLIES_TO_TC VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
      Execute Immediate 'ALTER TABLE G_OPERATION_HIST ADD APPLIES_TO_MFG_PLAN VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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