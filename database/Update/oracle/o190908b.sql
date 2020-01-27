/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/08/2019
   versions: 
      issue:
       desc: Column INVENTORY_ITEM_NUMBER length limit be changed to 60 characters
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  v_sql LONG;
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190908b';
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
	  Execute Immediate
	  'DROP INDEX TCM_INVENTORY0001';
	  
	  Execute Immediate
	  'ALTER TABLE TCM_INVENTORY MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  
	  begin
		v_sql := 'CREATE UNIQUE INDEX TCM_INVENTORY0001 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER,BUSINESS_UNIT)';
		execute immediate v_sql;
	  exception
		WHEN already_exists THEN
	      NULL; -- suppresses ORA-00955 exception
	  end;
	  
	  Execute Immediate
	  'ALTER TABLE TCM_INVENTORY_HIST MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  
	  Execute Immediate
	  'ALTER TABLE TCM_TRANSACTION MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  
	  Execute Immediate
	  'ALTER TABLE IM_MATERIAL_ALLOCATION MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'INVENTORY_ITEM_NUMBER'
		  and upper(table_name) = 'TCM_INVENTORY_REQUALIFICATION';
	  if (v_column_exists = 1) then
		  Execute Immediate 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  end if;
	  
	  Execute Immediate
	  'ALTER TABLE RI_TRANSACT_EXT MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  
	  Execute Immediate
	  'ALTER TABLE SN_LOWER_LEVEL_EXT MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  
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