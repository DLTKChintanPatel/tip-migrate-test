/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 01/31/2020
   versions: 7.10
      issue: 39100
       desc: Add APPLIES_TO_CA_FOLLOWUP column in G_STANDARD_TEXT table.


       
*/

--ORACLE
ALTER TABLE G_STANDARD_TEXT ADD APPLIES_TO_CA_FOLLOWUP VARCHAR2(1 CHAR) DEFAULT 'F';
