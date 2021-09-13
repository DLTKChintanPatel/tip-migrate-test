/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/03/2021
   versions: WEB
      issue: TWJ-3695
       desc: Added OP_CONTROL_INSPECTION, OP_CONTROL_MANUFACTURING, OP_CONTROL_OSP columns to STG_OPERATION
 New Fields: OP_CONTROL_INSPECTION 
             OP_CONTROL_MANUFACTURING 
             OP_CONTROL_OSP 
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210903f';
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
		Execute Immediate 'ALTER TABLE STG_OPERATION ADD OP_CONTROL_INSPECTION VARCHAR2(1 char) DEFAULT ''F'' NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
		Execute Immediate 'ALTER TABLE STG_OPERATION ADD OP_CONTROL_MANUFACTURING VARCHAR2(1 char) DEFAULT ''F'' NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

    BEGIN
		Execute Immediate 'ALTER TABLE STG_OPERATION ADD OP_CONTROL_OSP VARCHAR2(1 char) DEFAULT ''F'' NULL';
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
