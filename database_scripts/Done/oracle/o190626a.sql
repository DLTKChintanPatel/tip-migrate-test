/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Tanvi
       date: 06/26/2019
   versions: 7.10.9
      issue: 36610, 36611, 36430
       desc: Increase field size for Operation Remarks and Part Revision. Add Step Order Sub to interface tables.  
*/

alter table INT_ROUTE_CODE rename column OPERATION_REMARKS to oldOperation_REMARKS;
alter table INT_ROUTE_CODE add OPERATION_REMARKS clob;
update INT_ROUTE_CODE set OPERATION_REMARKS = oldOPERATION_REMARKS;
alter table INT_ROUTE_CODE drop column oldOPERATION_REMARKS;
alter table INT_ROUTE_CODE add STEP_ORDER_SUB number(10,0);

alter table INT_WORK_ORDER_OPERATION_STEPS rename column OPERATION_REMARKS to oldOperation_REMARKS;
alter table INT_WORK_ORDER_OPERATION_STEPS add OPERATION_REMARKS clob;
update INT_WORK_ORDER_OPERATION_STEPS set OPERATION_REMARKS = oldOPERATION_REMARKS;
alter table INT_WORK_ORDER_OPERATION_STEPS drop column oldOPERATION_REMARKS;
alter table INT_WORK_ORDER_OPERATION_STEPS add STEP_ORDER_SUB number(10,0);

alter table INT_SN_BOM_LOWER modify LL_PART_REV varchar2(10 char);
alter table INT_SN_BOM_UPPER modify UL_PART_REV varchar2(10 char);
alter table INT_SN_CONFIG modify UPPER_REVISION varchar2(10 char);
alter table INT_SN_CONFIG modify LOWER_REVISION varchar2(10 char);
alter table INT_WO_PICK_LIST modify COMPONENT_REV varchar2(10 char);
alter table G_WORK_ORDERS_PICK_LIST modify COMPONENT_REV varchar2(10 char);