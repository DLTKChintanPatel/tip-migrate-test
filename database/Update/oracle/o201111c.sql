/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/11/2020
   versions: 10.0.0.15
      issue: TWJ-1869
       desc: Make WORK_ORDER_NOTE_MTSN not nullable in STG_WORK_ORDER table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  
BEGIN
  filename := 'o201111c';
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
		Execute Immediate 'UPDATE STG_WORK_ORDER SET WORK_ORDER_NOTE_MTSN = 0 WHERE WORK_ORDER_NOTE_MTSN IS NULL';
		Execute Immediate 'ALTER TABLE STG_WORK_ORDER MODIFY WORK_ORDER_NOTE_MTSN NUMBER(10, 0) DEFAULT 0 NOT NULL';
	  EXCEPTION
		WHEN column_not_exists THEN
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