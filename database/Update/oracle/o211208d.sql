/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/08/2021
   versions: WEB
      issue: TWJ-6386
       desc: Change LOCATOR_ID DataType in G_SN_TRANSACTIONS, G_LOT_TRANSACTIONS, G_HOST_TRANS, STG_INV_TRANSACTIONS tables. 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0; 
BEGIN
  filename := 'o211208d';
  res := update_begin_step(filename, '10.0.0.16');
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
     where upper(column_name) = 'LOCATOR_ID'
      and upper(table_name) = 'G_SN_TRANSACTIONS';
      

     if (v_column_exists <> 0) then
      execute immediate 'alter table G_SN_TRANSACTIONS modify (LOCATOR_ID varchar2(15))';
    end if;
	
	Select count(*) into v_column_exists
     from user_tab_cols
     where upper(column_name) = 'LOCATOR_ID'
      and upper(table_name) = 'G_LOT_TRANSACTIONS';
      

     if (v_column_exists <> 0) then
      execute immediate 'alter table G_LOT_TRANSACTIONS modify (LOCATOR_ID varchar2(15))';
    end if;
	
	Select count(*) into v_column_exists
     from user_tab_cols
     where upper(column_name) = 'LOCATOR_ID'
      and upper(table_name) = 'STG_INV_TRANSACTIONS';
      

     if (v_column_exists <> 0) then
      execute immediate 'alter table STG_INV_TRANSACTIONS modify (LOCATOR_ID varchar2(15))';
    end if;
	
	
	 Select count(*) into v_column_exists
     from user_tab_cols
     where upper(column_name) = 'LOCATOR_ID'
      and upper(table_name) = 'G_HOST_TRANS';
      

     if (v_column_exists <> 0) then
      execute immediate 'alter table G_HOST_TRANS modify (LOCATOR_ID varchar2(15))';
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