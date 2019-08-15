/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 08/15/2019
   versions: 7.10
      issue: 37160
       desc: Add new column in TCM_PWADMIN table.


       
*/

--ORACLE
ALTER TABLE TCM_PWADMIN ADD ALLOW_ENTRY_SHELFLIFE_EXPDATE VARCHAR2(1 CHAR) DEFAULT 'F' NOT NULL;
ALTER TABLE TCM_PWADMIN ADD ALLOW_ENTRY_REM_ROOM_MINS VARCHAR2(1 CHAR) DEFAULT 'F' NOT NULL;

Insert Into SQL_UPDATE values ('o190815a', '7.10.10', SYSDATE, SYSDATE);

