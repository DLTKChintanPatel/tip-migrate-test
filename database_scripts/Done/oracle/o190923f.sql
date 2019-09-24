/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 19/09/2019
   versions: 
      issue: 
       desc: Add commodity field in STG_ASL table
*/


ALTER TABLE STG_ASL ADD COMMODITY_CODE VARCHAR2(81 char);

Insert Into SQL_UPDATE values ('o190923f', '10.0.0.06', SYSDATE, SYSDATE);