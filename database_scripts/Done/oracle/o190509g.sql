/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_PLANNING_APPROVAL_TYPE table. 
 New Fields: 
*/

create table G_PLANNING_APPROVAL_TYPE (
  G_PLANNING_APPROVAL_TYPE_PK number(10,0) not null,
  PLANNING_APPROVAL_TYPE varchar2(50 char) not null,
  PLANNING_APPROVAL_DESC varchar2(240 char),
  R_STATUS varchar2(1 char) not null,
  BUSINESS_UNIT varchar2(3 char) not null,
  WHO_MODIFIED varchar2(8 char),
  DATE_MODIFIED date
);

CREATE SEQUENCE G_PLANNING_APPROVAL_TYPE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Alter Table G_PLANNING_APPROVAL_TYPE Add Constraint G_PLANNING_APPROVAL_TYPE_PK Primary Key (G_PLANNING_APPROVAL_TYPE_PK);

create unique index G_PLANNING_APPROVAL_TYPE001 on G_PLANNING_APPROVAL_TYPE (PLANNING_APPROVAL_TYPE, BUSINESS_UNIT);
