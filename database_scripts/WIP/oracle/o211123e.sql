/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 23/11/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create a new Index on SR_PN_CERT_AUDIT
*/


DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211123e';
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
	  Execute Immediate 
		'CREATE UNIQUE INDEX SR_PN_CERT_AUDIT001 ON SR_PN_CERT_AUDIT (BUSINESS_UNIT, SUPPLIER_NUMBER, PART_NUMBER, SITE_CODE, HOST_ORGANIZATION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 
		'CREATE INDEX SR_PN_CERT_AUDIT002 ON SR_PN_CERT_AUDIT (BUSINESS_UNIT, PART_NUMBER)';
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