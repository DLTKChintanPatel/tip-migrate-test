/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: 
       desc: STG_BOM_UPPER make UL_PART_REV nullable
 New Fields: 
*/

ALTER TABLE STG_BOM_UPPER MODIFY UL_PART_REV VARCHAR2(10 char);

Insert Into SQL_UPDATE values ('o190731a', '7.10.10', SYSDATE, SYSDATE);
