/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 08/27/2019
    versions: WEB
      issue: 36849
       desc: Change the allowed description length for CA6M popup to 255 and add PARENT_PK to the G_DLL_CODES unique index
*/

alter table G_DLL_CODES alter column CODE_DESC nvarchar(255);
GO

Update G_DLL_CODETYPES set DESC_LENGTH = 255 where CODE_NAME = 'Causes';

if exists (select * from sysindexes where name = 'GDLLCODES001') DROP INDEX G_DLL_CODES.GDLLCODES001;
CREATE UNIQUE INDEX GDLLCODES001 ON G_DLL_CODES (CODETYPE_SN, CODE_ID, BUSINESS_UNIT, PARENT_PK);

Insert Into SQL_UPDATE values ('m190827a', '7.10.11', GETDATE(), GETDATE());
