/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_PLAN_APPR table. 
 New Fields: 	
*/

create table G_PLAN_APPR (
  G_PLAN_APPR_PK number(10,0) not null,
  APPROVEDBY varchar2(8 char),
  ASMNT_ORDER number(10,0),
  PLAN_APPROVAL_STATUS varchar2(8 char),
  BUSINESS_UNIT varchar2(3 char) not null,
  TRANSACTED_BY varchar2(8 char),
  TRANSACTION_COMPLETED date,
  PLAN_ITEM varchar2(20 char) not null,
  ITEM_VALUE varchar2(32 char) not null,
  PLAN_NUMBER number(10,0) not null,
  PLAN_REVISION number(10,0) not null,
  SPEC_INST_SN number(10,0),
  REVISION varchar2(10 char) 
);

CREATE SEQUENCE G_PLAN_APPR_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Alter Table G_PLAN_APPR Add Constraint G_PLAN_APPR_PK Primary Key (G_PLAN_APPR_PK);
