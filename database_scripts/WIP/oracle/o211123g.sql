/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 23/11/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create a new Index on SR_QIC_RANKS
*/


DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211123g';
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
		'CREATE INDEX SR_QIC_RANKS001 ON SR_QIC_RANKS (BUSINESS_UNIT, SUPPLIER_NUMBER)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 
		'CREATE INDEX SR_QIC_RANKS002 ON SR_QIC_RANKS (BUSINESS_UNIT, QIC_CODE)';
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