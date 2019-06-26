/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: TQ-105
       desc: Fix attachment column for PO Line Agent
*/

ALTER TABLE STG_CLAUSE_CODE ALTER COLUMN FILE_ATTACHMENT varbinary(MAX);
