/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/23/2019
    versions: 7.10.10
      issue: 35312
       desc: Add Setup fields for Criteria importing
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190723a';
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
		where upper(column_name) = 'ENABLE_IP_CRITERIA_IMPORT'
		  and upper(table_name) = 'IP_SETUP';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table IP_SETUP add ENABLE_IP_CRITERIA_IMPORT varchar2(1 char) default ''F''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ENABLE_RI_CRITERIA_IMPORT'
		  and upper(table_name) = 'RI_SETUP';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table RI_SETUP add ENABLE_RI_CRITERIA_IMPORT varchar2(1 char) default ''F''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALLOW_IP_CRITERIA_IMPORT'
		  and upper(table_name) = 'IP_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table IP_PWADMIN add ALLOW_IP_CRITERIA_IMPORT varchar2(1 char) default ''F''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALLOW_IP_RESULTS_IMPORT'
		  and upper(table_name) = 'IP_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table IP_PWADMIN add ALLOW_IP_RESULTS_IMPORT varchar2(1 char) default ''F''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALLOW_RI_CRITERIA_IMPORT'
		  and upper(table_name) = 'RI_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table RI_PWADMIN add ALLOW_RI_CRITERIA_IMPORT varchar2(1 char) default ''F''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALLOW_RI_RESULTS_IMPORT'
		  and upper(table_name) = 'RI_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table RI_PWADMIN add ALLOW_RI_RESULTS_IMPORT varchar2(1 char) default ''F''';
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