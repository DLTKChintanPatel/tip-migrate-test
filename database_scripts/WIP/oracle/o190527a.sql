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

alter table G_ITEM_MASTER_EXT add TRACE_BY_INVENTORY_ITEM_NUMBER varchar2(1 char) default 'F';