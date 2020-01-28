/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/23/2020
      issue: TQ-1953
       desc: Add MRP_ROUTE_REV and ALTERNATE to the G_ROUTE_OPERATION_STEPS table and update unique index.
*/

 alter table G_ROUTE_OPERATION_STEPS add MRP_ROUTE_REV varchar2(6 char);
 alter table G_ROUTE_OPERATION_STEPS add ALTERNATE varchar2(10 char);
 
 drop index G_ROUTE_OPERATION_STEPS001;
 CREATE UNIQUE INDEX "G_ROUTE_OPERATION_STEPS001" ON "G_ROUTE_OPERATION_STEPS" ("ROUTE_CODE", "ROUTE_REV", "ROUTE_NUMBER", "STEP_ORDER", "STEP_ORDER_SUB", "ROUTING_SEQUENCE_ID", "HOST_ITEMID", "BUSINESS_UNIT", "PLAN_NUMBER", "PLAN_REVISION", "MRP_ROUTE_REV", "ALTERNATE");
