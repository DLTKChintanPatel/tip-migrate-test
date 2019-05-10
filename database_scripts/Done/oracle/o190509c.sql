/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create MD_PWADMIN table
 New Fields: 
*/

create table MD_PWADMIN (
  SECURITY_GROUP varchar2(10 char) not null,
  BUSINESS_UNIT varchar2(3 char) not null,
  ALW_EDIT_MFG_PLAN varchar2(1 char) not null,
  ALW_PRIOR_RLS_PLAN varchar2(1 char) not null,
  ALW_RMV_HOLD varchar2(1 char) not null,
  ALW_ASSOC_MFG_PLAN varchar2(1 char) not null,
  ALW_ADD_REQUIREMENT varchar2(1 char) not null,
  ALLOW_APPROVAL_OVERRIDE varchar2(1 char) not null,
  MD_PWADMIN_PK number(10,0) not null,
  ALW_EDIT_WORK_ORDER varchar2(1 char) not null
);

CREATE SEQUENCE MD_PWADMIN_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Alter Table MD_PWADMIN Add Constraint MD_PWADMIN_PK Primary Key (MD_PWADMIN_PK);

create unique index MD_PWADMIN001 on MD_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT);