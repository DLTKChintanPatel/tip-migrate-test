/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: 
       desc: Add IP_CRIT_REQ_TOOLS table
 New Fields: 
*/

DROP TABLE IP_CRIT_REQ_TOOLS;

CREATE TABLE IP_CRIT_REQ_TOOLS (
	IP_CRIT_REQ_TOOLS_Pk number(10,0) not null,
	CRIT_SN number(10,0) not null,
	CRIT_CODE varchar2(20 char) not null,
	CRIT_REV number(10,0) not null,
	BUSINESS_UNIT varchar2(3 char) not null,
	ASSET_NAME varchar2(32 char) not null,
	ASSET_TYPE varchar2(1 char) not null
)

CREATE SEQUENCE IP_CRIT_REQ_TOOLS_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

Alter Table IP_CRIT_REQ_TOOLS Add Constraint IP_CRIT_REQ_TOOLS_PK Primary Key (IP_CRIT_REQ_TOOLS_PK); 