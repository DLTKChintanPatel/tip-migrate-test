/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/18/2019
   versions: WEB
      issue: 
       desc: Create MATERIAL_EXPIR_SUP_OVERRIDE table
 New Fields: 
*/

create table MATERIAL_EXPIR_SUP_OVERRIDE (
  MOD_LINK_FROM varchar2(20 char) not null,
  MOD_LINK_PK number(10, 0) not null,
  MOD_LINK_REV number(10, 0),
  OVERRIDE_MTSN number(10, 0) not null,
  OVERRIDE_ATTACHMENT_GRP number(10, 0) not null,
  WHO_APPROVED varchar2(8 char) not null,
  DATE_APPROVED date not null,
  BUSINESS_UNIT varchar2(3 char) not null,
  OVERRIDDEN_FOR varchar2(8 char)
);

Insert Into SQL_UPDATE values ('o190718a', '7.10.10', SYSDATE, SYSDATE);
