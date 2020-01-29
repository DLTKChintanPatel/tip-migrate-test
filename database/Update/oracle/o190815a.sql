/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 08/15/2019
   versions: 7.10
      issue: 37160
       desc: Add new column in TCM_PWADMIN table.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190815a';
  res := update_begin_step(filename, '7.10.11');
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
		where upper(column_name) = 'ALLOW_ENTRY_SHELFLIFE_EXPDATE'
		  and upper(table_name) = 'TCM_PWADMIN';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE TCM_PWADMIN ADD ALLOW_ENTRY_SHELFLIFE_EXPDATE VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALLOW_ENTRY_REM_ROOM_MINS'
		  and upper(table_name) = 'TCM_PWADMIN';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE TCM_PWADMIN ADD ALLOW_ENTRY_REM_ROOM_MINS VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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