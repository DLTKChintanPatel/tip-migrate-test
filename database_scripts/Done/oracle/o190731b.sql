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

ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY OPERATION_CODE varchar2(15 char) NULL;
ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY STEP_ORDER number(10,0) NULL;

Insert Into SQL_UPDATE values ('o190731b', '7.10.10', SYSDATE, SYSDATE);
