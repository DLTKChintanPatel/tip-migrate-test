/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 17/09/2019
   versions: web
      issue: TQ-681
       desc: Added new column MATERIAL_TRANSACTION to G_BUSINESS_UNIT to table
 New Fields: MATERIAL_TRANSACTION	
*/

alter table G_BUSINESS_UNIT add MATERIAL_TRANSACTION varchar2(1 char) default 'F';
update G_BUSINESS_UNIT set MATERIAL_TRANSACTION = 'F' where MATERIAL_TRANSACTION is null;

Insert Into SQL_UPDATE values ('o190917g', '10.0.0.06', SYSDATE, SYSDATE);
