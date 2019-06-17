/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 06/14/2019
   versions: WEB
      issue: 
       desc: Add the split_from_nc field for the NC Split functionality
 New Fields: 
*/

ALTER TABLE NONCONFORM ADD SPLIT_FROM_NC VARCHAR2(10 CHAR);

ALTER TABLE NONCONFORM_HIST ADD SPLIT_FROM_NC VARCHAR2(10 CHAR);
