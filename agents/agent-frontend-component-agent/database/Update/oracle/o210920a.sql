/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/20/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Set DESCRIPTION in SN_EVENT to NULL.
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  column_alrady_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_alrady_null, -1451);
BEGIN
  filename := 'o210920a';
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
	  Execute Immediate 'ALTER TABLE SN_EVENT MODIFY (DESCRIPTION NULL)';

	EXCEPTION
	  WHEN column_not_exists THEN
		NULL;
      WHEN table_not_exists THEN
        NULL;
      WHEN column_alrady_null THEN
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
