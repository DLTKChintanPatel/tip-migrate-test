/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create G_PLANNING_TYPE table
 New Fields: 
*/

create table G_PLANNING_TYPE (
  G_PLANNING_TYPE_PK number(10,0) not null,
  PLANNING_TYPE varchar2(50 char) not null,
  PLANNING_DESC varchar2(240 char),
  IS_DEFAULT varchar2(1 char) not null,
  R_STATUS varchar2(1 char) not null,
  BUSINESS_UNIT varchar2(3 char) not null,
  WHO_MODIFIED varchar2(8 char),
  DATE_MODIFIED date
);

CREATE SEQUENCE G_PLANNING_TYPE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Alter Table G_PLANNING_TYPE Add Constraint G_PLANNING_TYPE_PK Primary Key (G_PLANNING_TYPE_PK); 

create unique index G_PLANNING_TYPE001 on G_PLANNING_TYPE (PLANNING_TYPE, BUSINESS_UNIT);