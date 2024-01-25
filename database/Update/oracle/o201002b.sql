/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/02/2020
   versions: 10.0.0.15
      issue: TWJ-1041
       desc: New fields in CA_APPR for APPR_REJECT_REASON and APPR_REJECT_COMMENT_MTSN.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201002b';
  res := update_begin_step(filename, '10.0.0.15');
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
    Execute Immediate 'ALTER TABLE CA_APPR ADD APPR_REJECT_REASON VARCHAR2(30 CHAR)';
  EXCEPTION
    WHEN column_exists THEN
    NULL;
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE CA_APPR ADD APPR_REJECT_COMMENT_MTSN number(10,0)';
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