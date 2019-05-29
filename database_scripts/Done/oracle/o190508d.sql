/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/08/2019
   versions: WEB
      issue: 
       desc: Add new parameter for ASSOCIATE INVENTORY
 New Fields: PROMPT_TO_ASSOCIATE_INVENTORY
*/


alter table RI_SETUP add PROMPT_TO_ASSOCIATE_INVENTORY varchar2(2 char) default 'F';
