/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/22/2019
    versions: 7.10.10
      issue: 35655
       desc: Add Export Classification fields to AC_EXPORT_LICENSE and AUDIT
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190722a';
  res := update_begin_step(filename, '7.10.10');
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
		where upper(column_name) = 'EXPORT_CLASSIFICATION_US'
		  and upper(table_name) = 'AC_EXPORT_LICENSE';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_US varchar2(50 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'EXPORT_CLASSIFICATION_UK'
		  and upper(table_name) = 'AC_EXPORT_LICENSE';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_UK varchar2(50 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'EXPORT_CLASSIFICATION_US'
		  and upper(table_name) = 'AC_EXPORT_LICENSE_AUDIT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_US varchar2(50 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'EXPORT_CLASSIFICATION_UK'
		  and upper(table_name) = 'AC_EXPORT_LICENSE_AUDIT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_UK varchar2(50 char)';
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