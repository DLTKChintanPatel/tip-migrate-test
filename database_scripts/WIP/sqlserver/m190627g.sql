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
	RI_RECORD_PK numeric(10,0) NOT NULL,
	BUSINESS_UNIT nvarchar(3) NOT NULL,
	SUB_TIER_SUPPLIER_NAME nvarchar(80),
	SUB_TIER_SUPPLIER_NUMBER nvarchar(30),
	
)

CREATE UNIQUE INDEX RI_SUBTIER_ASSOCIATION ON RI_SUBTIER_ASSOCIATION (RI_RECORD_PK,BUSINESS_UNIT,SUB_TIER_SUPPLIER_NAME, SUB_TIER_SUPPLIER_NUMBER)