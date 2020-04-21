/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Chintan
       date: 04/21/2020
    versions: 10.0.0.12
      issue: 40473
       desc:  New Security Permission parameter to prevent user from Editing the “Planning Approval Type” on Mfg Plan or Work Inst
	    New Fields: ALW_EDIT_APPR_TYPE
*/

ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_APPR_TYPE VARCHAR2(1 char); 
UPDATE SFE_PWADMIN SET ALW_EDIT_APPR_TYPE = 'F' WHERE ALW_EDIT_APPR_TYPE IS NULL;
