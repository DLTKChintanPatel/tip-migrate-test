/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/10/2019
   versions: 
      issue: TQ-691
       desc: Add new field in STG_WORK_ORDER and G_WORK_ORDERS
 New Fields: COMPLETION_SUBINVENTORY
*/

ALTER TABLE STG_WORK_ORDER ADD COMPLETION_SUBINVENTORY NVARCHAR(10);
ALTER TABLE G_WORK_ORDERS ADD COMPLETION_SUBINVENTORY NVARCHAR(10);