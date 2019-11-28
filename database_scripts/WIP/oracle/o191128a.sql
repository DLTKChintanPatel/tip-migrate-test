/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/25/2019
   versions: WEB
      issue: TQ-1530
       desc: Add ALLOW_PROCESS_PRERELEASE_TCM column for G_OPERATION_EXT table
 New Fields: PLAN_APPROVAL_STATUS
*/

ALTER TABLE G_OPERATION_EXT ADD ALLOW_PROCESS_PRERELEASE_TCM VARCHAR2(1 CHAR);