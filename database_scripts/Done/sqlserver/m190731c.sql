/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: 
       desc:
 New Fields: CLAUSE_TEXT 
*/

ALTER TABLE STG_CLAUSE_CODE ADD CLAUSE_TEXT NVARCHAR(MAX);

Insert Into SQL_UPDATE values ('m190731c', '7.10.10', GETDATE(), GETDATE());
