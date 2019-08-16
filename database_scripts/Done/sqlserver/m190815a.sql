/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 08/15/2019
   versions: 7.10
      issue: 37160
       desc: Add new column in TCM_PWADMIN table.
*/

ALTER TABLE TCM_PWADMIN ADD ALLOW_ENTRY_SHELFLIFE_EXPDATE nvarchar(1) NOT NULL DEFAULT 'F';
ALTER TABLE TCM_PWADMIN ADD	ALLOW_ENTRY_REM_ROOM_MINS nvarchar(1) NOT NULL DEFAULT 'F';

Insert Into SQL_UPDATE values ('m190815a', '7.10.11', GETDATE(), GETDATE());
