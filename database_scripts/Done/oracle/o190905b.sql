/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/05/2019
   versions: WEB
      issue: 
       desc: Drop field from STG_PROJECT
 New Fields: 
*/

ALTER TABLE STG_PROJECT DROP COLUMN CONTRACT_TYPE;

Insert Into SQL_UPDATE values ('o190905b', '7.10.11', SYSDATE, SYSDATE);
