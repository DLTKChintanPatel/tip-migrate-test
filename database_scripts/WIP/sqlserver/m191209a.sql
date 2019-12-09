/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Riley
       date: 12/09/2019
   versions: 
      issue: 38921
       desc: TIPQA WEB: When Mfg Plan was moved from MD to SFE, some MD PWADMIN Parameters were not moved


       
*/

--MSSQL

ALTER TABLE MD_PWADMIN
DROP COLUMN ALW_ADD_REQUIREMENT, ALLOW_APPROVAL_OVERRIDE, ALW_EDIT_WORK_ORDER;
