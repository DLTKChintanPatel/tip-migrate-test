/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/11/2020
   versions: 10.0.0.15
      issue: TWJ-1869
       desc: Make WORK_ORDER_NOTE_MTSN not nullable in STG_WORK_ORDER table.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  allready_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(allready_not_null, -1442);
  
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


    Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'WORK_ORDER_NOTE_MTSN'
		  and upper(table_name) = 'STG_WORK_ORDER';
	  
	  if (v_column_exists > 0) then
      Execute Immediate 'UPDATE STG_WORK_ORDER SET WORK_ORDER_NOTE_MTSN = 0 WHERE WORK_ORDER_NOTE_MTSN IS NULL';
      BEGIN
        Execute Immediate 'ALTER TABLE STG_WORK_ORDER MODIFY WORK_ORDER_NOTE_MTSN NUMBER(10, 0) DEFAULT 0 NOT NULL';
        EXCEPTION
      WHEN allready_not_null THEN
      NULL;
      END;
	  end if;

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