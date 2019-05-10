/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create GD_PROJECT_TO_LOGIN table
 New Fields: 
*/

create table GD_PROJECT_TO_LOGIN (
  GD_PROJECT_TO_LOGIN_PK number(10,0) not null,
  PROJECT varchar2(50 char) not null,
  LOGINID varchar2(8 char) not null,
  BUSINESS_UNIT varchar2(3 char) not null,
  ORIG_BUSINESS_UNIT varchar2(3 char) not null,
  WHO_MODIFIED varchar2(8 char),
  DATE_MODIFIED date
);

CREATE SEQUENCE GD_PROJECT_TO_LOGIN_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Alter Table GD_PROJECT_TO_LOGIN Add Constraint GD_PROJECT_TO_LOGIN_PK Primary Key (GD_PROJECT_TO_LOGIN_PK);

create unique index GD_PROJECT_TO_LOGIN001 on GD_PROJECT_TO_LOGIN (PROJECT, LOGINID, BUSINESS_UNIT);
