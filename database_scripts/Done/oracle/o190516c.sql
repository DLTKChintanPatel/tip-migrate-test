/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: Adding who modified and date modified to Gt code maintenance screens
 New Fields: 
*/

CREATE TABLE GT_STOCK_ROOM_EXT (
  STOCK_ROOM varchar2(2 char) NOT NULL,
  REVISED_BY varchar2(8 char) NOT NULL,
  DATE_REVISED date NOT NULL,
  BUSINESS_UNIT varchar2(3 char) NOT NULL
);

CREATE TABLE GT_FED_SUPPLY_CODE_EXT (
  FED_SUPPLY_CODE varchar2(8 char) NOT NULL,
  REVISED_BY varchar2(8 char) NOT NULL,
  DATE_REVISED date NOT NULL,
  BUSINESS_UNIT varchar2(3 char) NOT NULL
);

CREATE TABLE GT_REPAIR_EXT (
  REPAIR_SN NUMBER(10,0) NOT NULL,
  REVISED_BY varchar2(8 char) NOT NULL,
  DATE_REVISED date NOT NULL,
  BUSINESS_UNIT varchar2(3 char) NOT NULL
);
