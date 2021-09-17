/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 09/17/2021
   versions: 10.0.0.16
      issue: TWJ-53033
       desc: Added forceActionDueDate to CA_TYPE_EXT
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210917b';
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
	  Execute Immediate 'ALTER TABLE CA_TYPE_EXT ADD FORCE_ACTION_DUE_DATE VARCHAR(1 CHAR) DEFAULT ''F''';

	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE CA_TYPE_EXT_HIST ADD FORCE_ACTION_DUE_DATE VARCHAR(1 CHAR) DEFAULT ''F''';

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
