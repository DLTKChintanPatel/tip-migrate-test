/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/13/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Update G_UI_ELEMENTS table to ADD APPLIES_TO_FLEET_MANAGEMENT column
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'fleetmanagement_guielements';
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
	  Execute Immediate 'ALTER TABLE G_UI_ELEMENTS ADD APPLIES_TO_FLEET_MANAGEMENT VARCHAR(1 CHAR) DEFAULT ''F'' NOT NULL';

	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

  BEGIN
	  Execute Immediate 'ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE varchar2(1 char)';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
  END;


  BEGIN
	  Execute Immediate 'ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_FORM_DATA varchar2(1 char)';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
  END;

  BEGIN
	  Execute Immediate 'ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_INCREMENTAL_USE varchar2(1 char)';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
  END;

  BEGIN
	  Execute Immediate 'ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_INCREMENTAL_HR varchar2(1 char)';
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
