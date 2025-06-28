/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 06/28/2021
   versions: 10.0.0.16
      issue: TWJ-5392
       desc: Add a document path columns to the DM_TYPE, DM_TYPE_HIST, DM_DOCUMENT, and DM_DOCUMENT_HIST tables.
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210628b';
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
	  Execute Immediate 'ALTER TABLE DM_TYPE ADD DEFAULT_DOC_PATH VARCHAR2(255 CHAR)';

	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
    
    BEGIN
	  Execute Immediate 'ALTER TABLE DM_TYPE_HIST ADD DEFAULT_DOC_PATH VARCHAR2(255 CHAR)';

	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
    
    BEGIN
	  Execute Immediate 'ALTER TABLE DM_DOCUMENT ADD CHECKEDOUT_DOC_PATH VARCHAR2(255 CHAR)';

	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
    
    BEGIN
	  Execute Immediate 'ALTER TABLE DM_DOCUMENT_HIST ADD CHECKEDOUT_DOC_PATH VARCHAR2(255 CHAR)';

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
