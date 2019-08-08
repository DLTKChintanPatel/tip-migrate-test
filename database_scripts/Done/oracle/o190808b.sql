/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/08/2019
   versions: WEB
      issue: 
       desc: Change ORGANIZATION_ID to be nullable
 New Fields: 
*/

ALTER TABLE STG_OPERATION MODIFY ORGANIZATION_ID VARCHAR2(10 CHAR) NULL;

Insert Into SQL_UPDATE values ('o190808b', '7.10.10', SYSDATE, SYSDATE);
