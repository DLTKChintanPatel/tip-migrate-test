/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/09/2021
   versions: 10.0.0.16
      issue: TWJ-6386
       desc: Change LOCATOR_ID DataType in G_SN_TRANSACTIONS, G_LOT_TRANSACTIONS, G_HOST_TRANS, 
			STG_INV_TRANSACTIONS, G_WORK_ORDERS_PICK_LIST, STG_WO_PICK_LIST tables.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211209b';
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
		execute immediate 'alter table G_SN_TRANSACTIONS ADD (LOCATOR_ID_NEW varchar2(15))';
		execute immediate 'UPDATE G_SN_TRANSACTIONS set LOCATOR_ID_NEW = TO_CHAR(LOCATOR_ID)';
		execute immediate 'alter table G_SN_TRANSACTIONS drop column LOCATOR_ID';
		execute immediate 'alter table G_SN_TRANSACTIONS rename column LOCATOR_ID_NEW to LOCATOR_ID';
	end if;
	
	
	Select count(*) into v_column_exists
		from user_tab_cols
    where upper(column_name) = 'LOCATOR_ID'
		and upper(table_name) = 'G_LOT_TRANSACTIONS';

    if (v_column_exists <> 0) then
		execute immediate 'alter table G_LOT_TRANSACTIONS ADD (LOCATOR_ID_NEW varchar2(15))';
		execute immediate 'UPDATE G_LOT_TRANSACTIONS set LOCATOR_ID_NEW = TO_CHAR(LOCATOR_ID)';
		execute immediate 'alter table G_LOT_TRANSACTIONS drop column LOCATOR_ID';
		execute immediate 'alter table G_LOT_TRANSACTIONS rename column LOCATOR_ID_NEW to LOCATOR_ID';
	end if;
	
	
	Select count(*) into v_column_exists
		from user_tab_cols
    where upper(column_name) = 'LOCATOR_ID'
		and upper(table_name) = 'G_HOST_TRANS';
      
    if (v_column_exists <> 0) then
        BEGIN
            execute immediate 'alter table G_HOST_TRANS ADD (LOCATOR_ID_NEW varchar2(15))';
            EXCEPTION
                WHEN column_exists THEN
                  NULL;
        END;
		execute immediate 'UPDATE G_HOST_TRANS set LOCATOR_ID_NEW = TO_CHAR(LOCATOR_ID)';
		execute immediate 'alter table G_HOST_TRANS drop column LOCATOR_ID';
		execute immediate 'alter table G_HOST_TRANS rename column LOCATOR_ID_NEW to LOCATOR_ID';
	end if;
	
	
	Select count(*) into v_column_exists
		from user_tab_cols
    where upper(column_name) = 'LOCATOR_ID'
		and upper(table_name) = 'STG_INV_TRANSACTIONS';
      
    if (v_column_exists <> 0) then
		execute immediate 'alter table STG_INV_TRANSACTIONS ADD (LOCATOR_ID_NEW varchar2(15))';
		execute immediate 'UPDATE STG_INV_TRANSACTIONS set LOCATOR_ID_NEW = TO_CHAR(LOCATOR_ID)';
		execute immediate 'alter table STG_INV_TRANSACTIONS drop column LOCATOR_ID';
		execute immediate 'alter table STG_INV_TRANSACTIONS rename column LOCATOR_ID_NEW to LOCATOR_ID';
	end if;
	
	
	Select count(*) into v_column_exists
		from user_tab_cols
    where upper(column_name) = 'LOCATOR_ID'
		and upper(table_name) = 'G_WORK_ORDERS_PICK_LIST';
      
    if (v_column_exists <> 0) then
		execute immediate 'alter table G_WORK_ORDERS_PICK_LIST ADD (LOCATOR_ID_NEW varchar2(15))';
		execute immediate 'UPDATE G_WORK_ORDERS_PICK_LIST set LOCATOR_ID_NEW = TO_CHAR(LOCATOR_ID)';
		execute immediate 'alter table G_WORK_ORDERS_PICK_LIST drop column LOCATOR_ID';
		execute immediate 'alter table G_WORK_ORDERS_PICK_LIST rename column LOCATOR_ID_NEW to LOCATOR_ID';
	end if;
	
	
	Select count(*) into v_column_exists
		from user_tab_cols
    where upper(column_name) = 'LOCATOR_ID'
		and upper(table_name) = 'STG_WO_PICK_LIST';
      

    if (v_column_exists <> 0) then
		execute immediate 'alter table STG_WO_PICK_LIST ADD (LOCATOR_ID_NEW varchar2(15))';
		execute immediate 'UPDATE STG_WO_PICK_LIST set LOCATOR_ID_NEW = TO_CHAR(LOCATOR_ID)';
		execute immediate 'alter table STG_WO_PICK_LIST drop column LOCATOR_ID';
		execute immediate 'alter table STG_WO_PICK_LIST rename column LOCATOR_ID_NEW to LOCATOR_ID';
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