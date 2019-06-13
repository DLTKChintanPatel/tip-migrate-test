/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/30/2019
   versions: WEB
      issue: 
       desc: Create SN_BOM_LOWER_EXT table
 New Fields: 
*/

create table SN_BOM_LOWER_EXT (
  SN_BOM_LOWER_PK number(10,0) NOT NULL,
  TRACE_BY_INVENTORY_ITEM_NUMBER varchar2(1 char) DEFAULT ('F') NOT NULL
);

alter table SN_BOM_LOWER_EXT add CONSTRAINT SN_BOM_LOWER_EXT_PK PRIMARY KEY (SN_BOM_LOWER_PK);
