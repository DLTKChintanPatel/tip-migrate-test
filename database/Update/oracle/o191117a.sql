/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis Bemann
       date: 11/16/2019
   versions: 10.0.0.07
      issue: 37942
       desc: Need fields for Manufacturing Plan to be put in SFE PwAdmin
 New Fields: ALW_EDIT_MFG_PLAN, ALW_PRIOR_RLS_PLAN, ALW_RMV_HOLD, ALW_ASSOC_MFG_PLAN, ALW_ADD_REQUIREMENT
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191117a';
  res := update_begin_step(filename, '10.0.0.07');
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
        	where upper(column_name) = 'ALW_EDIT_MFG_PLAN'
        		and upper(table_name) = 'SFE_PWADMIN';
        if (v_column_exists = 0) then
        	Execute Immediate 'ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_MFG_PLAN VARCHAR2(1 char)';
        end if;
        
        Select count(*) into v_column_exists
        	from user_tab_cols
        	where upper(column_name) = 'ALW_PRIOR_RLS_PLAN'
        		and upper(table_name) = 'SFE_PWADMIN';
        if (v_column_exists = 0) then
        	Execute Immediate 'ALTER TABLE SFE_PWADMIN ADD ALW_PRIOR_RLS_PLAN VARCHAR2(1 char)';
        end if;
        
        Select count(*) into v_column_exists
        	from user_tab_cols
        	where upper(column_name) = 'ALW_RMV_HOLD'
        		and upper(table_name) = 'SFE_PWADMIN';
        if (v_column_exists = 0) then
        	Execute Immediate 'ALTER TABLE SFE_PWADMIN ADD ALW_RMV_HOLD VARCHAR2(1 char)';
        end if;
        
        Select count(*) into v_column_exists
        	from user_tab_cols
        	where upper(column_name) = 'ALW_ASSOC_MFG_PLAN'
        		and upper(table_name) = 'SFE_PWADMIN';
        if (v_column_exists = 0) then
        	Execute Immediate 'ALTER TABLE SFE_PWADMIN ADD ALW_ASSOC_MFG_PLAN VARCHAR2(1 char)';
        end if;
        
        Select count(*) into v_column_exists
        	from user_tab_cols
        	where upper(column_name) = 'ALW_ADD_REQUIREMENT'
        		and upper(table_name) = 'SFE_PWADMIN';
        if (v_column_exists = 0) then
        	Execute Immediate 'ALTER TABLE SFE_PWADMIN ADD ALW_ADD_REQUIREMENT VARCHAR2(1 char)';
        end if;

		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_EDIT_MFG_PLAN = ''F'' WHERE ALW_EDIT_MFG_PLAN IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_PRIOR_RLS_PLAN = ''F'' WHERE ALW_PRIOR_RLS_PLAN IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_RMV_HOLD = ''F'' WHERE ALW_RMV_HOLD IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_ASSOC_MFG_PLAN = ''F'' WHERE ALW_ASSOC_MFG_PLAN IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_ADD_REQUIREMENT = ''F'' WHERE ALW_ADD_REQUIREMENT IS NULL';
		
		Select count(*) into v_column_exists
        	from user_tab_cols
        	where upper(column_name) = 'COLUMN'
        		and upper(table_name) = 'MD_PWADMIN';
        if (v_column_exists = 1) then
        	Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_EDIT_MFG_PLAN';
        end if;
        
        Select count(*) into v_column_exists
        	from user_tab_cols
        	where upper(column_name) = 'COLUMN'
        		and upper(table_name) = 'MD_PWADMIN';
        if (v_column_exists = 1) then
        	Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_PRIOR_RLS_PLAN';
        end if;
        
        Select count(*) into v_column_exists
        	from user_tab_cols
        	where upper(column_name) = 'COLUMN'
        		and upper(table_name) = 'MD_PWADMIN';
        if (v_column_exists = 1) then
        	Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_RMV_HOLD';
        end if;
        
        Select count(*) into v_column_exists
        	from user_tab_cols
        	where upper(column_name) = 'COLUMN'
        		and upper(table_name) = 'MD_PWADMIN';
        if (v_column_exists = 1) then
        	Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_ASSOC_MFG_PLAN';
        end if;
    
		Execute Immediate
		'UPDATE AC_MENU_WEB SET MODULE_TYPE = ''SFE'' WHERE MENU_ITEM = ''frmManufacturingPlan''';
		Execute Immediate
		'UPDATE AC_MENU_WEB SET PARENT_MENU_ID = 822 WHERE MENU_ITEM = ''frmManufacturingPlan''';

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