/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add SN_SPEC_INSTRUCTIONS_EXT table. 
 New Fields: 
*/

create table SN_SPEC_INSTRUCTIONS_EXT (
  SPEC_INST_SN number(10,0) not null,
  SPEC_INST_REV number(10,0) not null,
  BUSINESS_UNIT varchar2(3 char) not null,
  SN_SPEC_INSTRUCTIONS_PK number(10,0) not null,
  PLAN_NUMBER number(10,0),
  PLAN_REVISION number(10,0),
  PLAN_APPROVAL_STATUS varchar2(8 char),
  APPROVAL_MTSN number(10,0),
  ATTACH_GRP_APPR number(10,0) 
);

create unique index SN_SPEC_INSTRUCTIONS_EXT001 on SN_SPEC_INSTRUCTIONS_EXT (SPEC_INST_SN, SPEC_INST_REV, BUSINESS_UNIT);