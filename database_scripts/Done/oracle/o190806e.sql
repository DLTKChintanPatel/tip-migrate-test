/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: Create MATERIAL_EXPIR_SUP_OVERRIDE table
 New Fields: 
*/

drop table MATERIAL_EXPIR_SUP_OVERRIDE;

create table MATERIAL_EXPIR_SUP_OVERRIDE (
  MATERIAL_EXPIR_SUP_OVERRIDE_PK number(10,0) not null,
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

Alter Table MATERIAL_EXPIR_SUP_OVERRIDE Add Constraint MATERIAL_EXPIR_SUP_OVERRIDE_PK Primary Key (MATERIAL_EXPIR_SUP_OVERRIDE_PK);

CREATE SEQUENCE MATERIAL_EXPR_SUP_OVERRIDE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Insert Into SQL_UPDATE values ('o190806e', '7.10.10', SYSDATE, SYSDATE);
