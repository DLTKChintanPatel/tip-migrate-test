/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: 
       desc: Add RI_CRIT_REQ_TOOLS table
 New Fields: 
*/

CREATE TABLE RI_CRIT_REQ_TOOLS (
  RI_CRIT_REQ_TOOLS_PK number(10,0) not null,
  CRIT_SN number(10,0) not null,
  CRIT_CODE varchar2(20 char) not null,
  CRIT_REV number(10,0) not null,
  BUSINESS_UNIT varchar2(3 char) not null,
  ASSET_NAME varchar2(32 char) not null,
  ASSET_TYPE varchar2(1 char) not null
);

Alter Table RI_CRIT_REQ_TOOLS Add Constraint RI_CRIT_REQ_TOOLS_PK Primary Key (RI_CRIT_REQ_TOOLS_PK);

CREATE SEQUENCE RI_CRIT_REQ_TOOLS_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;
