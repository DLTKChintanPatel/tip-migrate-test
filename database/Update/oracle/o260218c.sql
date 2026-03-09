/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Sandesh Jadhav
   date: 02/18/2026
   versions: 10.20
   issue: WR-2329766-JMW-0002
   desc: Populate Default Segment Label with Segment Name for all existing Data Segments
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o260218c';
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

	  -- Populate DEFAULT_SEGMENT_LABEL with LABEL value for all Data Segments
	  Execute Immediate
	  'UPDATE G_UI_ELEMENTS SET DEFAULT_SEGMENT_LABEL = LABEL WHERE DEFAULT_SEGMENT_LABEL IS NULL';

	  dbms_output.put_line('Updated DEFAULT_SEGMENT_LABEL with LABEL for all Data Segments');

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
