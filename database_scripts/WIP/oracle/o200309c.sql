/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/09/2020
   versions: WEB
      issue: TQ-1630
       desc: Set default value for several columns of STG_GT_CAL_RECORD
*/

ALTER TABLE STG_GT_CAL_RECORD MODIFY CAL_COMPLETE DEFAULT 'F';
ALTER TABLE STG_GT_CAL_RECORD MODIFY ATTACHMENT_GRP DEFAULT 0;
ALTER TABLE STG_GT_CAL_RECORD MODIFY CAL_TYPE DEFAULT 'C';
ALTER TABLE STG_GT_CAL_RECORD MODIFY PM_COMPLETE DEFAULT 'F';