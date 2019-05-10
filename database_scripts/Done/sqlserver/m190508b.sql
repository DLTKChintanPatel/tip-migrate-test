/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/08/2019
   versions: WEB
      issue: 
       desc: Create RI_RECORD_EXT table to add CERT_NUM to Receivers
 New Fields: CERT_NUM	
*/


CREATE TABLE RI_RECORD_EXT (
  RI_RECORD_PK numeric(10,0) NOT NULL,
  CERT_NUM nvarchar(30),
  BUSINESS_UNIT nvarchar(3) NOT NULL
);

CREATE UNIQUE INDEX RI_RECORD_EXT0001 ON RI_RECORD_EXT (RI_RECORD_PK,BUSINESS_UNIT);
