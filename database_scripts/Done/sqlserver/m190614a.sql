/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 06/17/2019
   versions: WEB
      issue: 
       desc: This adds a field to hold the ncnumber of the nonconform that this item was split off from.
 New Fields: 
*/

ALTER TABLE NONCONFORM ADD SPLIT_FROM_NC NVARCHAR(10);

ALTER TABLE NONCONFORM_HIST ADD SPLIT_FROM_NC NVARCHAR(10);
