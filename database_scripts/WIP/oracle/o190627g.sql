/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: 
*/

CREATE TABLE RI_SUBTIER_ASSOCIATION (
	RI_RECORD_PK NUMBER(10,0) NOT NULL,
	BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
	SUB_TIER_SUPPLIER_NAME VARCHAR2(80 char),
	SUB_TIER_SUPPLIER_NUMBER VARCHAR2(30 char)
)