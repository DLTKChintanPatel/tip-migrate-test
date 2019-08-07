/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: ADD HOST_* fields to G_DEPARTMENTS table
 New Fields: 
*/

ALTER TABLE G_DEPARTMENTS ADD HOST_LAST_IMPORT_DATE date DEFAULT sysdate;
ALTER TABLE G_DEPARTMENTS ADD HOST_MRP_TYPE varchar2(20 char) DEFAULT 'TIPQA' NOT NULL;
ALTER TABLE G_DEPARTMENTS ADD HOST_ORGANIZATION varchar2(10 char);

Insert Into SQL_UPDATE values ('o190806c', '7.10.10', SYSDATE, SYSDATE);
