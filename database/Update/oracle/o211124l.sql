/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Added Index on multiple tables
 New Fields: 	
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211124l';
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
	    Execute Immediate 'CREATE INDEX DM_CUSTOM_DATA001 ON DM_CUSTOM_DATA (BUSINESS_UNIT, DMSN, ELEMENT_ID, REVISION)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX CM_APPR002 ON CM_APPR(BUSINESS_UNIT, CMSN)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX FME_APPR002 ON FME_APPR(BUSINESS_UNIT, FMESN)';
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
