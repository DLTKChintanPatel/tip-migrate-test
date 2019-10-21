/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/21/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: PLAN_NUMBER, PLAN_REVISION for G_WORK_ORDER_OPERATION_STEPS table
*/

ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD PLAN_NUMBER numeric(10,0) DEFAULT 0 NOT NULL;
ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD PLAN_REVISION numeric(10,0) DEFAULT 0 NOT NULL;
