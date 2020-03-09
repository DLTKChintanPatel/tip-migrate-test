/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/09/2020
   versions: WEB
      issue: TQ-1630
       desc: Set default value for several columns of STG_GT_CAL_RECORD
*/

ALTER TABLE STG_GT_CAL_RECORD ADD DEFAULT 'F' FOR CAL_COMPLETE ;
ALTER TABLE STG_GT_CAL_RECORD ADD DEFAULT 0 FOR ATTACHMENT_GRP ;
ALTER TABLE STG_GT_CAL_RECORD ADD DEFAULT 'C' FOR CAL_TYPE ;
ALTER TABLE STG_GT_CAL_RECORD ADD DEFAULT 'F' FOR PM_COMPLETE ;