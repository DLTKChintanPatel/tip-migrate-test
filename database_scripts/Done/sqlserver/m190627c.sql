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
  G_AQL_SAMPLE_PK numeric(10,0) NOT NULL,
  REVISED_BY nvarchar(8) NOT NULL,
  DATE_REVISED datetime NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL
);
