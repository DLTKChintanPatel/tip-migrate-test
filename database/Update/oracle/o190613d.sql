/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/30/2019
   versions: WEB
      issue: 
       desc: Add new parameter for SN_SETUP_EXT
 New Fields: INVENTORY_ITEM_NUMBER_VALIDATE
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190613d';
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
		where upper(column_name) = 'INVENTORY_ITEM_NUMBER_VALIDATE'
		and upper(table_name) = 'SN_SETUP_EXT';
	  
	   if (v_column_exists = 0) then
		 Execute Immediate
	     'alter table SN_SETUP_EXT add INVENTORY_ITEM_NUMBER_VALIDATE varchar2(1 char) DEFAULT(''O'') not null';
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