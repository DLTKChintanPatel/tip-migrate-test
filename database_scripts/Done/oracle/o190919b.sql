/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/19/2019
   versions: WEB
      issue: 
       desc: Added ISSUED_QUANTITY column to the table SN_LOWER_LEVEL
 New Fields: 	
*/

ALTER TABLE SN_LOWER_LEVEL ADD ISSUED_QUANTITY NUMBER(10,0);

Insert Into SQL_UPDATE values ('o190919b', '10.0.0.06', SYSDATE, SYSDATE);
