/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indices
 New Fields: 	
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125b';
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
	    Execute Immediate 'CREATE INDEX CM_TASK_PLAN002 ON CM_TASK_PLAN (BUSINESS_UNIT, CMSN)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CM_TASK_PLAN003 ON CM_TASK_PLAN (BUSINESS_UNIT, NEXT_ESC_DATE)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CM_TASK_PLAN_HIST002 ON CM_TASK_PLAN_HIST (BUSINESS_UNIT, CMSN)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX CORRECT006 ON CORRECT(BUSINESS_UNIT, CANUMBER)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX DM_DOCUMENT003 ON DM_DOCUMENT(BUSINESS_UNIT, DM_TYPE_CODE)';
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
