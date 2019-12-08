/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Riley
       date: 12/06/2019
   versions: 
      issue: 38921
       desc: TIPQA WEB: When Mfg Plan was moved from MD to SFE, some MD PWADMIN Parameters were not moved


       
*/

--MSSQL

ALTER TABLE SFE_PWADMIN
ADD ALLOW_APPROVAL_OVERRIDE nvarchar(1),
ALW_EDIT_WORK_ORDER nvarchar(1);
