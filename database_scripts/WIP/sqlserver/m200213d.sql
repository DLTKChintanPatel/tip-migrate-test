/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/13/2020
      issue: 39720
       desc: Increase column length of MESSAGENUM from 25 to 40 
*/

ALTER TABLE CA_TYPE_STD_LN_REL ALTER COLUMN MESSAGENUM nvarchar(40) NOT NULL;