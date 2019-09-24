/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: PLAN_NUMBER, PLAN_REVISION, ALTERNATE, PLAN_APPROVAL_STATUS, COMMON_OPERATION, APPROVAL_MTSN, ATTACH_GRP_APPR, PLANNING_APPROVAL_TYPE, MANUFACTURING_PLAN_REQUIRED 
*/

alter table G_WORK_ORDERS add PLAN_NUMBER number(10,0);
alter table G_WORK_ORDERS add PLAN_REVISION number(10,0);
alter table G_WORK_ORDERS add ALTERNATE varchar2(10 char);
alter table G_WORK_ORDERS add PLAN_APPROVAL_STATUS varchar2(8 char) default 'APPROVED';

alter table G_ROUTE_CODE add PLAN_NUMBER number(10,0);
alter table G_ROUTE_CODE add PLAN_REVISION number(10,0);
alter table G_ROUTE_CODE add PLAN_APPROVAL_STATUS varchar2(8 char);
alter table G_ROUTE_CODE add APPROVAL_MTSN number(10,0);
alter table G_ROUTE_CODE add ATTACH_GRP_APPR number(10,0);

alter table G_OPERATION_EXT add PLAN_NUMBER number(10,0);
alter table G_OPERATION_EXT add PLAN_REVISION number(10,0);
alter table G_OPERATION_EXT add COMMON_OPERATION varchar2(1 char);
alter table G_OPERATION_EXT add PLAN_APPROVAL_STATUS varchar2(8 char);
alter table G_OPERATION_EXT add G_OPERATION_PK number(10,0);
alter table G_OPERATION_EXT add APPROVAL_MTSN number(10,0);
alter table G_OPERATION_EXT add ATTACH_GRP_APPR number(10,0);

alter table G_OPERATION_TO_SN_DEFECT add PLAN_NUMBER number(10,0);
alter table G_OPERATION_TO_SN_DEFECT add PLAN_REVISION number(10,0);

alter table G_OPERATION_TO_SKILL add PLAN_NUMBER number(10,0);
alter table G_OPERATION_TO_SKILL add PLAN_REVISION number(10,0);

alter table G_OPERATION add PLAN_NUMBER number(10,0);
alter table G_OPERATION add PLAN_REVISION number(10,0);

alter table G_ROUTE_OPERATION_STEPS add PLAN_NUMBER number(10,0);
alter table G_ROUTE_OPERATION_STEPS add PLAN_REVISION number(10,0);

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

end;
/

ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT G_OPERATION_EXT_PK;
drop index G_OPERATION_TO_SN_DEFECT001;
drop index G_OPERATION_TO_SKILL001;
drop index GOPERATION001;
drop index G_OPERATION_HIST001;
