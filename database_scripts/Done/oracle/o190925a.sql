/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/24/2019
    versions: 10.0.0.6	
      issue: 
       desc: add flag on business unit to allow multiple users to login from the same station, record that station
*/


ALTER TABLE G_BUSINESS_UNIT ADD (ALLOW_MULTI_TIME VARCHAR2(1 CHAR) DEFAULT 'F');

ALTER TABLE SFE_CLOCK ADD (CLOCK_FROM_MACHINE VARCHAR2(100 CHAR) );

Insert Into SQL_UPDATE values ('o190925a', '10.0.0.06', SYSDATE, SYSDATE);