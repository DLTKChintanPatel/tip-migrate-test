/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 05/21/2019
   versions: 
      issue: 
       desc: Adding Date Revised and Revised By fields to GT code maintenance
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190521b';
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
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_FED_SUPPLY_CLASS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_FED_SUPPLY_CLASS ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_FED_SUPPLY_CLASS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_FED_SUPPLY_CLASS ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_INDUSTRIAL_SEC_CLASS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_INDUSTRIAL_SEC_CLASS ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_INDUSTRIAL_SEC_CLASS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_INDUSTRIAL_SEC_CLASS ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_INTERVAL';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_INTERVAL ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_INTERVAL';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_INTERVAL ADD DATE_REVISED date';
    end if;

	  

	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_COMM_CODE';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_COMM_CODE ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_COMM_CODE';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_COMM_CODE ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_REPAIR_CD';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_REPAIR_CD ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_REPAIR_CD';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_REPAIR_CD ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_LOCATION';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_LOCATION ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_LOCATION';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_LOCATION ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_TOOL_CLASS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_TOOL_CLASS ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_TOOL_CLASS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_TOOL_CLASS ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_CATEGORY';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_CATEGORY ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_CATEGORY';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_CATEGORY ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_TOOL_LIMITATIONS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_TOOL_LIMITATIONS ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_TOOL_LIMITATIONS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_TOOL_LIMITATIONS ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_TOOL_CRITICALITY';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_TOOL_CRITICALITY ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_TOOL_CRITICALITY';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_TOOL_CRITICALITY ADD DATE_REVISED date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'REVISED_BY'
      and upper(table_name) = 'GT_STATUS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_STATUS ADD REVISED_BY varchar2(8 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'DATE_REVISED'
      and upper(table_name) = 'GT_STATUS';
    if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE GT_STATUS ADD DATE_REVISED date';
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