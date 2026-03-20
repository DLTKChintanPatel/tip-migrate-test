/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Krishna
       date: 02/22/2026
   versions: 10.20.0
      issue: WR-2329766-JMW-0006
       desc: Add SEGMENT_LABEL column to G_UI_RECORDS_TO_ELEMENTS for per-instance segment label override
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o260222a';
  res := update_begin_step(filename, '10.20');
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

	  -- Add SEGMENT_LABEL column to G_UI_RECORDS_TO_ELEMENTS
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD (SEGMENT_LABEL VARCHAR2(40))';
        dbms_output.put_line('Column SEGMENT_LABEL added to G_UI_RECORDS_TO_ELEMENTS');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column SEGMENT_LABEL already exists in G_UI_RECORDS_TO_ELEMENTS');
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
