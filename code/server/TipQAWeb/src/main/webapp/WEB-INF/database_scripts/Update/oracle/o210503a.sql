/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: TIPTech
       date: 05/03/2021
   versions: 10.0.0.16
      issue: TWJ-5161
       desc: Changing SUBINVENTORY to SUBINVENTORY_CODE
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  
BEGIN
  filename := 'o210503a';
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

    Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SUBINVENTORY'
		  and upper(table_name) = 'STG_INV_TRANSACTIONS';
	  
	  if (v_column_exists > 0) then
		  Execute Immediate 'ALTER TABLE STG_INV_TRANSACTIONS RENAME COLUMN SUBINVENTORY TO SUBINVENTORY_CODE';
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