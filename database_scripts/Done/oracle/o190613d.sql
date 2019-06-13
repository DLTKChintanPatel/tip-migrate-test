/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/30/2019
   versions: WEB
      issue: 
       desc: Add new parameter for SN_SETUP_EXT
 New Fields: INVENTORY_ITEM_NUMBER_VALIDATE
*/

alter table SN_SETUP_EXT add INVENTORY_ITEM_NUMBER_VALIDATE varchar2(1 char) DEFAULT('O') not null;
