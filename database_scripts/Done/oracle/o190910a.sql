/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/10/2019
   versions: 7.10.11
      issue: TQ-507
       desc: Add plan number and plan revision column in G_OPERATION_HIST as they exist in G_OPERATION
 New Fields: PLAN_NUMBER, PLAN_REVISION	
*/

ALTER TABLE G_OPERATION_HIST ADD PLAN_NUMBER NUMBER(10,0);
ALTER TABLE G_OPERATION_HIST ADD PLAN_REVISION NUMBER(10,0);

Insert Into SQL_UPDATE values ('o190910a', '7.10.11', SYSDATE, SYSDATE);
