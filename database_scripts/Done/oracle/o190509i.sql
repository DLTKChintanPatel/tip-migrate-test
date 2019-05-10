/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_MANUFACTURING_PLAN and G_MANUFACTURING_PLAN_AUDIT tables. 
 New Fields: 
*/

create table G_MANUFACTURING_PLAN (
  G_MANUFACTURING_PLAN_PK number(10,0) not null,
  PLAN_NUMBER number(10,0) not null,
  PLAN_REVISION number(10,0) not null,
  PART_NUMBER varchar2(50 char) not null,
  PART_REVISION varchar2(10 char) not null,
  PRIOR_PLAN_ON_HOLD varchar2(1 char) not null,
  AUDIT_REVISION number(10,0) not null,
  R_STATUS varchar2(1 char) not null,
  CHANGE_COMMENTS_MTSN number(10,0),
  CHANGE_COMMENTS_ATTACHMENT_GRP number(10,0) not null,
  PLAN_COMMENTS_MTSN number(10,0),
  PLAN_COMMENTS_ATTACHMENT_GRP number(10,0) not null,
  APPROVAL_MTSN number(10,0),
  ATTACH_GRP_APPR number(10,0),
  BUSINESS_UNIT varchar2(3 char) not null,
  PLAN_APPROVAL_STATUS varchar2(8 char) not null,
  PLANNING_APPROVAL_TYPE varchar2(50 char) not null,
  PLANNING_TYPE varchar2(20 char),
  WHO_MODIFIED varchar2(8 char),
  DATE_MODIFIED date
);

CREATE SEQUENCE G_MANUFACTURING_PLAN_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Alter Table G_MANUFACTURING_PLAN Add Constraint G_MANUFACTURING_PLAN_PK Primary Key (G_MANUFACTURING_PLAN_PK);

create unique index G_MANUFACTURING_PLAN001 on G_MANUFACTURING_PLAN (PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);

create table G_MANUFACTURING_PLAN_AUDIT (
  G_MANUFACTURING_PLAN_AUDIT_PK number(10,0) not null,
  G_MANUFACTURING_PLAN_PK number(10,0) not null,
  PLAN_NUMBER number(10,0) not null,
  PLAN_REVISION number(10,0) not null,
  PART_NUMBER varchar2(50 char) not null,
  PART_REVISION varchar2(10 char) not null,
  PRIOR_PLAN_ON_HOLD varchar2(1 char) not null,
  AUDIT_REVISION number(10,0) not null,
  R_STATUS varchar2(1 char) not null,
  CHANGE_COMMENTS_MTSN number(10,0),
  CHANGE_COMMENTS_ATTACHMENT_GRP number(10,0) not null,
  PLAN_COMMENTS_MTSN number(10,0),
  PLAN_COMMENTS_ATTACHMENT_GRP number(10,0) not null,
  APPROVAL_MTSN number(10,0),
  ATTACH_GRP_APPR number(10,0),
  BUSINESS_UNIT varchar2(3 char) not null,
  PLAN_APPROVAL_STATUS varchar2(8 char) not null,
  PLANNING_APPROVAL_TYPE varchar2(50 char) not null,
  PLANNING_TYPE varchar2(20 char),
  WHO_MODIFIED varchar2(8 char),
  DATE_MODIFIED date
);

CREATE SEQUENCE G_MANUFACTURING_PLAN_AUDIT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Alter Table G_MANUFACTURING_PLAN_AUDIT Add Constraint G_MANUFACTURING_PLAN_AUDIT_PK Primary Key (G_MANUFACTURING_PLAN_AUDIT_PK);

create unique index G_MANUFACTURING_PLAN_AUDIT001 on G_MANUFACTURING_PLAN_AUDIT (PLAN_NUMBER, PLAN_REVISION, AUDIT_REVISION, BUSINESS_UNIT);
