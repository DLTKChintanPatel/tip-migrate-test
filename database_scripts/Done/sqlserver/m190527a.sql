/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: TRACE_BY_INVENTORY_ITEM_NUMBER
*/

IF COL_LENGTH('G_ITEM_MASTER_EXT','TRACE_BY_INVENTORY_ITEM_NUMBER') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD TRACE_BY_INVENTORY_ITEM_NUMBER nvarchar(1) DEFAULT 'F';