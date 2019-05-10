/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/08/2019
   versions: WEB
      issue: 
       desc: Create RI_TRANSACT_EXT table to add INVENTORY_ITEM_NUMBER to RI Transaction
 New Fields: INVENTORY_ITEM_NUMBER
*/


create table RI_TRANSACT_EXT (
    RI_TRANSACT_PK number(10,0) not null,
    INVENTORY_ITEM_NUMBER varchar2(100 char),
    BUSINESS_UNIT varchar2(3 char) not null
);