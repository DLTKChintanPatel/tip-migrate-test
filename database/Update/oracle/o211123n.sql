/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Adding indexes for FME_RECORD table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211123n';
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
	    Execute Immediate 'CREATE INDEX FME_RECORD002 ON FME_RECORD (FME_STATUS, BUSINESS_UNIT)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;

      BEGIN
	    Execute Immediate 'CREATE INDEX FME_RECORD003 ON FME_RECORD (FME_TYPE, BUSINESS_UNIT)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;

      BEGIN
	    Execute Immediate 'CREATE INDEX FME_RECORD004 ON FME_RECORD (FMENUMBER, BUSINESS_UNIT)';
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
