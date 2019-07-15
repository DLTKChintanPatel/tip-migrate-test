/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/14/2019
    versions: WEB
      issue: 
       desc: Add TRACE_CODE to staging table for serial number interface
*/

ALTER TABLE STG_SERIAL_NUM ADD TRACE_CODE VARCHAR2(60 CHAR);

Insert Into SQL_UPDATE values ('o190714a', '7.10.10', SYSDATE, SYSDATE);
