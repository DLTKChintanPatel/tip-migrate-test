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
  filename := 'o211125c';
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
	    Execute Immediate 'CREATE INDEX CH_SERIAL_PRODUCT002 ON CH_SERIAL_PRODUCT (BUSINESS_UNIT, CHSN, CH_LETTER)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_TYPE002 ON CH_TYPE (BUSINESS_UNIT, CH_TYPE, R_STATUS)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_TYPE_CA_TYPE_REL002 ON CH_TYPE_CA_TYPE_REL (BUSINESS_UNIT, CH_TYPE)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_TYPE_RPT_TYPE_REL002 ON CH_TYPE_RPT_TYPE_REL (BUSINESS_UNIT, CH_TYPE)';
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
