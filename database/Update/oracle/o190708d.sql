/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 07/08/2019
   versions: WEB
      issue: 
       desc: Add Step Order Sub to SN_BOM_LOWER
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190708d';
  res := update_begin_step(filename, '7.10.9');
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
		where upper(column_name) = 'STEP_ORDER_SUB'
		and upper(table_name) = 'SN_BOM_LOWER';
		  
		if (v_column_exists = 0) then
			Execute Immediate 'ALTER TABLE SN_BOM_LOWER ADD STEP_ORDER_SUB NUMERIC(10, 0)';	  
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