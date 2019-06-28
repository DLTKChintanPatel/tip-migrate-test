/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/28/2019
   versions: WEB
      issue: TCM Bug Fix
       desc: Increase the length for description fields
*/

ALTER TABLE TCM_INV_STAT MODIFY [DESCRIPTION] VARCHAR2(80 CHAR) NULL;

ALTER TABLE TCM_ALLOC_STAT MODIFY [DESCRIPTION] VARCHAR2(80 CHAR) NULL;