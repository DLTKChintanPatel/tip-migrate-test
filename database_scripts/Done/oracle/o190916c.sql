/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/16/2019
    versions: WEB
      issue: 
       desc: Bring over G_ITEM_MASTER_EXT db changes from GD OTS so we can add on from here and add new fields to G_ITEM_MASTER_EXT and TCM_INVENTORY
*/

DECLARE
  v_column_exists number := 0;  
BEGIN
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD PLANNING_APPROVAL_TYPE VARCHAR2(50 CHAR)';
  end if;
  
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'MANUFACTURING_PLAN_REQUIRED'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD MANUFACTURING_PLAN_REQUIRED VARCHAR2(1 CHAR)';
  end if;
  
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'TRACE_BY_INVENTORY_ITEM_NUMBER'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD TRACE_BY_INVENTORY_ITEM_NUMBER VARCHAR2(1 CHAR) DEFAULT ''F''';
  end if;
  
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'COOLER_LIFE_MINUTES'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD COOLER_LIFE_MINUTES NUMBER(10)';
  end if;
  
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'COOLER_LIFE_WARNING_MINUTES'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD COOLER_LIFE_WARNING_MINUTES NUMBER(10)';
  end if;
  
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'TCM_OVER_CONSUMPTION_VLD'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD TCM_OVER_CONSUMPTION_VLD VARCHAR2(1 CHAR)';
  end if;
  
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'SEND_BUYER_MAT_OVER_CONS_NOTIF'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD SEND_BUYER_MAT_OVER_CONS_NOTIF VARCHAR2(1 CHAR)';
  end if;
end;
/

UPDATE G_ITEM_MASTER_EXT SET TCM_OVER_CONSUMPTION_VLD = 'N' WHERE TCM_OVER_CONSUMPTION_VLD IS NULL;
UPDATE G_ITEM_MASTER_EXT SET SEND_BUYER_MAT_OVER_CONS_NOTIF = 'F' WHERE SEND_BUYER_MAT_OVER_CONS_NOTIF IS NULL;

ALTER TABLE G_ITEM_MASTER_EXT ADD REQUIRE_MANUFACTURE_DATE VARCHAR2(1 CHAR) DEFAULT 'F';
ALTER TABLE G_ITEM_MASTER_EXT ADD WARN_DAYS_PAST_MANUFACTURE NUMBER(10) DEFAULT 0;

ALTER TABLE TCM_INVENTORY ADD MANUFACTURE_DATE DATE;

ALTER TABLE TCM_INVENTORY_HIST ADD MANUFACTURE_DATE DATE;

Insert Into SQL_UPDATE values ('o190916c', '10.0.0.06', SYSDATE, SYSDATE);
