/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: 
       desc: STG_WORK_ORDER_OPERATION_STEPS  make OPERATION_CODE, STEP_ORDER nullable
 New Fields: 
*/

ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN OPERATION_CODE nvarchar(15) NULL;
ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN STEP_ORDER numeric(10,0) NULL;

Insert Into SQL_UPDATE values ('m190731b', '7.10.10', GETDATE(), GETDATE());
