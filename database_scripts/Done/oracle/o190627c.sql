/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: Added Extention table to G_AQL_SAMPLE
 New Fields: 
*/

CREATE TABLE G_AQL_SAMPLE_EXT (
  G_AQL_SAMPLE_PK NUMBER(10,0) NOT NULL,
  REVISED_BY varchar2(8 char) NOT NULL,
  DATE_REVISED date NOT NULL,
  BUSINESS_UNIT varchar2(3 char) NOT NULL
);
