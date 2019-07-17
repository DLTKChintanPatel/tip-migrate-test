/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/15/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add field to control security access to the Transaction Log screen 
*/

alter table AC_SECURITY_GROUP_EXT add ALLOW_ACCESS_SUPPLIER_AUDIT varchar2(1 char) DEFAULT 'F' NOT NULL;

Insert Into SQL_UPDATE values ('o190715e', '7.10.10', SYSDATE, SYSDATE);