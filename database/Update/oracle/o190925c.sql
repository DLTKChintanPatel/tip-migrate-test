/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/25/2019
    versions: WEB
      issue: 
       desc: Add R_STATUS to STG_ASL_STATUS
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190925c';
  res := update_begin_step(filename, '10.0.0.06');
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
		where upper(column_name) = 'R_STATUS'
		  and upper(table_name) = 'STG_ASL_STATUS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_ASL_STATUS ADD R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL';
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