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


ALTER TABLE RI_SETUP ADD PROMPT_TO_ASSOCIATE_INVENTORY nvarchar(2) DEFAULT 'F';
