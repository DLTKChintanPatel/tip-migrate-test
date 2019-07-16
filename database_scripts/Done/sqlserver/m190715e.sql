/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/2/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional fields to G_TRANSACT_LOG 
*/

alter table AC_SECURITY_GROUP_EXT add ALLOW_ACCESS_SUPPLIER_AUDIT nvarchar(1) NOT NULL DEFAULT 'F';

Insert Into SQL_UPDATE values ('m190715e', '7.10.10', GETDATE(), GETDATE());
