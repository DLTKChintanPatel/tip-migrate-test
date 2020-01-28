/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: ACTIVATE_SUB_TIER_SUPPLIER, USES_SUB_TIER_SUPPLIERS
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190627g';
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
			where upper(column_name) = 'ACTIVATE_SUB_TIER_SUPPLIER'
			and upper(table_name) = 'RI_SETUP';
			  
		if (v_column_exists = 0) then
			Execute Immediate 'alter table RI_SETUP add ACTIVATE_SUB_TIER_SUPPLIER varchar2(1 char)';	  
		end if;	  
	  
	  Execute Immediate
	  'update RI_SETUP set ACTIVATE_SUB_TIER_SUPPLIER = ''D'' where ACTIVATE_SUB_TIER_SUPPLIER is null';
	  
	  Select count(*) into v_column_exists
			from user_tab_cols
			where upper(column_name) = 'USES_SUB_TIER_SUPPLIERS'
			and upper(table_name) = 'SR_PART_NUMBER_STATUS';
			  
		if (v_column_exists = 0) then
			Execute Immediate 'alter table SR_PART_NUMBER_STATUS add USES_SUB_TIER_SUPPLIERS varchar2(1 char)';	  
		end if;	  
	  
	  Execute Immediate
	  'update SR_PART_NUMBER_STATUS set USES_SUB_TIER_SUPPLIERS = ''F'' where USES_SUB_TIER_SUPPLIERS is null';
	  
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