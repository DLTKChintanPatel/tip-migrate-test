/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/29/2019
   versions: WEB
      issue: 
       desc: Add columns in TCM_INVENTORY table
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190529c';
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
		where upper(column_name) = 'WORK_ORDER'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD WORK_ORDER VARCHAR2(50 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DATE_CONTAINER_OPENED'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD DATE_CONTAINER_OPENED DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CONTAINER_OPENED'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD CONTAINER_OPENED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'WORK_ORDER'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD WORK_ORDER VARCHAR2(50 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DATE_CONTAINER_OPENED'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD DATE_CONTAINER_OPENED DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CONTAINER_OPENED'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD CONTAINER_OPENED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 817;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(817, ''WORK_ORDER'', ''TCM_INFO_GROUP'', ''text'', ''TCM_INVENTORY.WORK_ORDER'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 818;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(818, ''PROJECT'', ''TCM_INFO_GROUP'', ''text'', ''G_WORK_ORDERS.PROJECT'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 819;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(819, ''CUSTOMER'', ''TCM_INFO_GROUP'', ''text'', ''G_WORK_ORDERS.CUSTOMER_ID'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 820;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(820, ''DATE_CONTAINER_OPENED'', ''TCM_INFO_GROUP'', ''date'', ''TCM_INVENTORY.DATE_CONTAINER_OPENED'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 821;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(821, ''SDS_NUMBER'', ''TCM_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.MSDS_NUMBER'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_TYPE = 'TCM' and Q_FIELD_ID = 817;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES(''TCM'', 817, 18, ''TCM_INFO_GROUP'', NULL, NULL, NULL)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_TYPE = 'TCM' and Q_FIELD_ID = 818;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES(''TCM'', 818, 19, ''TCM_INFO_GROUP'', NULL, NULL, NULL)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_TYPE = 'TCM' and Q_FIELD_ID = 819;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES(''TCM'', 819, 20, ''TCM_INFO_GROUP'', NULL, NULL, NULL)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_TYPE = 'TCM' and Q_FIELD_ID = 820;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES(''TCM'', 820, 21, ''TCM_INFO_GROUP'', NULL, NULL, NULL)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_TYPE = 'TCM' and Q_FIELD_ID = 821;
	  if (v_rocord_exists = 0) then
	  execute immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES(''TCM'', 821, 22, ''TCM_INFO_GROUP'', NULL, NULL, NULL)';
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