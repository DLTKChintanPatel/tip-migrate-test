/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2019
   versions: WEB
      issue: 
       desc: Add new security parameters for background processes
 New Fields: ALW_APPLY_VIEW, ALW_PREVIEW_VIEW_RESULTS, ALW_ACCESS_CONFIGURE_SCHEMA, ALW_DELETE_INTERFACE_PROFILE, ALW_ADD_EDIT_INTERFACE_PROFILE
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190715a';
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
		where upper(column_name) = 'ALW_APPLY_VIEW'
		  and upper(table_name) = 'AC_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE AC_PWADMIN ADD ALW_APPLY_VIEW VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALW_PREVIEW_VIEW_RESULTS'
		  and upper(table_name) = 'AC_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE AC_PWADMIN ADD ALW_PREVIEW_VIEW_RESULTS VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALW_ACCESS_CONFIGURE_SCHEMA'
		  and upper(table_name) = 'AC_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE AC_PWADMIN ADD ALW_ACCESS_CONFIGURE_SCHEMA VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALW_DELETE_INTERFACE_PROFILE'
		  and upper(table_name) = 'AC_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE AC_PWADMIN ADD ALW_DELETE_INTERFACE_PROFILE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALW_ADD_EDIT_INTERFACE_PROFILE'
		  and upper(table_name) = 'AC_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE AC_PWADMIN ADD ALW_ADD_EDIT_INTERFACE_PROFILE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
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