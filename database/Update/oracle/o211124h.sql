/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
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
  filename := 'o211124h';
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
	    Execute Immediate 'CREATE INDEX CH_PRODUCT_STD002 ON CH_PRODUCT_STD (BUSINESS_UNIT, CHSN)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_PRODUCT002 ON CH_PRODUCT (BUSINESS_UNIT, CHSN)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_PRODUCT003 ON CH_PRODUCT (BUSINESS_UNIT, CASN)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_PRODUCT_GROUP002 ON CH_PRODUCT_GROUP (BUSINESS_UNIT, PRODUCT_GROUP, PRODUCT_GROUP_DESC, R_STATUS)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_PRODUCT_SUBGROUP002 ON CH_PRODUCT_SUBGROUP (BUSINESS_UNIT, PRODUCT_SUBGROUP, PRODUCT_SUBGROUP_DESC, R_STATUS)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_SERIAL_EVALUATION002 ON CH_SERIAL_EVALUATION (BUSINESS_UNIT, CHSN, CH_LETTER)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX CH_SERIAL_MASTER002 ON CH_SERIAL_MASTER (BUSINESS_UNIT, CHSN)';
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
