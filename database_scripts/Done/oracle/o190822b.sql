/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/22/2019
   versions: WEB
      issue: 
       desc: add field to indicate whether the values supplied should be forced to uppercase or not
 New Fields: 
*/

ALTER TABLE Q_FIELD ADD FORCE_UPPER VARCHAR2(1 CHAR) DEFAULT 'F';

Insert Into SQL_UPDATE values ('o190822b', '7.10.11', SYSDATE, SYSDATE);
