/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Riley
       date: 12/09/2019
   versions: 
      issue: 38921
       desc: TIPQA WEB: When Mfg Plan was moved from MD to SFE, some MD PWADMIN Parameters were not moved


       
*/

--ORACLE

ALTER TABLE MD_PWADMIN
DROP (ALLOW_APPROVAL_OVERRIDE, ALW_EDIT_WORK_ORDER, ALW_ADD_REQUIREMENT);
  
