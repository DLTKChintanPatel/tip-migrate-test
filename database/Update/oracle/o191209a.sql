/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Riley
       date: 12/09/2019
   versions: 10.0.0.08
      issue: 38921
       desc: TIPQA WEB: When Mfg Plan was moved from MD to SFE, some MD PWADMIN Parameters were not moved
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191209a';
  res := update_begin_step(filename, '10.0.0.08');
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
    	where upper(column_name) = 'ALLOW_APPROVAL_OVERRIDE'
    		and upper(table_name) = 'SFE_PWADMIN';
    if (v_column_exists = 0) then
    	Execute Immediate 'ALTER TABLE SFE_PWADMIN ADD ALLOW_APPROVAL_OVERRIDE VARCHAR2(1 char)';
    end if;
    
    Select count(*) into v_column_exists
    	from user_tab_cols
    	where upper(column_name) = 'ALW_EDIT_WORK_ORDER'
    		and upper(table_name) = 'SFE_PWADMIN';
    if (v_column_exists = 0) then
    	Execute Immediate 'ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_WORK_ORDER VARCHAR2(1 char)';
    end if;
		
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALLOW_APPROVAL_OVERRIDE = ''F'' WHERE ALLOW_APPROVAL_OVERRIDE IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_EDIT_WORK_ORDER = ''F'' WHERE ALW_EDIT_WORK_ORDER IS NULL';
		
		Select count(*) into v_column_exists
    	from user_tab_cols
    	where upper(column_name) = 'ALLOW_APPROVAL_OVERRIDE'
    		and upper(table_name) = 'MD_PWADMIN';
    if (v_column_exists = 1) then
    	Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALLOW_APPROVAL_OVERRIDE';
    end if;
    
    Select count(*) into v_column_exists
    	from user_tab_cols
    	where upper(column_name) = 'ALW_EDIT_WORK_ORDER'
    		and upper(table_name) = 'MD_PWADMIN';
    if (v_column_exists = 1) then
    	Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_EDIT_WORK_ORDER';
    end if;
    
    Select count(*) into v_column_exists
    	from user_tab_cols
    	where upper(column_name) = 'ALW_ADD_REQUIREMENT'
    		and upper(table_name) = 'MD_PWADMIN';
    if (v_column_exists = 1) then
    	Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_ADD_REQUIREMENT';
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
