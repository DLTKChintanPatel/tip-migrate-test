/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/09/2020
   versions: WEB
      issue: TQ-1795
       desc: OPERATION_CODE length chnaged 
*/



ALTER TABLE STG_OPERATION ALTER COLUMN OPERATION_CODE NVARCHAR(15) NOT NULL
