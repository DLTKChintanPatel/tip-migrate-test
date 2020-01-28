/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/27/2019
    versions: WEB
      issue: 
       desc: Add additional fields to the G_HOST_VENDOR... tables for capturing errors
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190827d';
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
		where upper(column_name) = 'ERROR_CODE'
		  and upper(table_name) = 'G_HOST_VENDOR_COMMODITY_STATUS';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE G_HOST_VENDOR_COMMODITY_STATUS ADD ERROR_CODE NUMBER(1,0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ERROR_MSG'
		  and upper(table_name) = 'G_HOST_VENDOR_COMMODITY_STATUS';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE G_HOST_VENDOR_COMMODITY_STATUS ADD ERROR_MSG clob';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ERROR_CODE'
		  and upper(table_name) = 'G_HOST_VENDOR_PART_STATUS';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE G_HOST_VENDOR_PART_STATUS ADD ERROR_CODE NUMBER(1,0)';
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