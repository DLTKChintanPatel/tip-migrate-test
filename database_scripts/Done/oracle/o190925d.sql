/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/25/2019
    versions: 10.0.0.6	
      issue: 
       desc: Remove default constraints and make HOST_MRP_TYPE nullable 
*/

Alter Table G_DEPARTMENTS MODIFY HOST_LAST_IMPORT_DATE Default NULL;
Alter Table G_DEPARTMENTS MODIFY HOST_MRP_TYPE Default NULL;

ALTER TABLE G_DEPARTMENTS MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) NULL;

Insert Into SQL_UPDATE values ('o190925d', '10.0.0.06', SYSDATE, SYSDATE);