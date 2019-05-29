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


create table RI_RECORD_EXT (
  RI_RECORD_PK number(10,0) not null,
  CERT_NUM varchar2(30 char),
  BUSINESS_UNIT varchar2(3 char) not null
);

CREATE UNIQUE INDEX RI_RECORD_EXT0001 ON RI_RECORD_EXT (RI_RECORD_PK,BUSINESS_UNIT);
