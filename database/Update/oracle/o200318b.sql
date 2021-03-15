/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/18/2020
   versions: WEB
      issue: 
       desc: Drop column from table NC_TYPE_EXT and NC_TYPE_EXT_HIST
 New Fields: 	
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200318b';
  res := update_begin_step(filename, '10.0.0.11');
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
		where upper(column_name) = 'PO_VALIDATE'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT DROP COLUMN PO_VALIDATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NC_RELEASE_VALIDATE'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT DROP COLUMN NC_RELEASE_VALIDATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PO_VALIDATE'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST DROP COLUMN PO_VALIDATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NC_RELEASE_VALIDATE'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST DROP COLUMN NC_RELEASE_VALIDATE';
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