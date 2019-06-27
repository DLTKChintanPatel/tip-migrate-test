/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Tanvi
       date: 06/26/2019
   versions: 7.10.9
      issue: 36610, 36611, 36430
       desc: Increase field size for Operation Remarks and Part Revision. Add Step Order Sub to interface tables.  
*/

Alter table INT_ROUTE_CODE alter column OPERATION_REMARKS nvarchar(MAX);
Alter table INT_ROUTE_CODE ADD STEP_ORDER_SUB numeric(10,0);

Alter table INT_WORK_ORDER_OPERATION_STEPS alter column OPERATION_REMARKS nvarchar(MAX);
Alter table INT_WORK_ORDER_OPERATION_STEPS ADD STEP_ORDER_SUB numeric(10,0);

Alter table INT_SN_BOM_LOWER alter column LL_PART_REV nvarchar(10);
Alter table INT_SN_BOM_UPPER alter column UL_PART_REV nvarchar(10);
Alter table INT_SN_CONFIG alter column UPPER_REVISION nvarchar(10);
Alter table INT_SN_CONFIG alter column LOWER_REVISION nvarchar(10);
Alter table INT_WO_PICK_LIST alter column COMPONENT_REV nvarchar(10);
Alter table G_WORK_ORDERS_PICK_LIST alter column COMPONENT_REV nvarchar(10);