/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: 
       desc: Make fields nullable
 New Fields: 
*/

ALTER TABLE STG_OPERATION MODIFY DEPARTMENT_CODE VARCHAR2(10 char) NULL;
ALTER TABLE STG_OPERATION MODIFY DEPARTMENT_ID NUMBER(10, 0) NULL;
ALTER TABLE STG_OPERATION MODIFY STANDARD_OPERATION_ID NUMBER(10, 0) NULL;

Insert Into SQL_UPDATE values ('o190730f', '7.10.10', SYSDATE, SYSDATE);