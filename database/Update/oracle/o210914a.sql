/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/14/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Rework G_UI_ELEMENTS so it has separate HOURS and USE settings
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210914a';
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
      Execute Immediate 'ALTER TABLE G_UI_ELEMENTS DROP COLUMN SEGMENT_STYLE_INCREMENTAL';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

	BEGIN
	  Execute Immediate 'ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_HOURS VARCHAR(1 CHAR) DEFAULT ''F''';

	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
    
    BEGIN
	  Execute Immediate 'ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_USE VARCHAR(1 CHAR) DEFAULT ''F''';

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
