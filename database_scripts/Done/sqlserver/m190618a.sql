/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Badri
       date: 06/18/2019
   versions: WEB
      issue: 
       desc: Increase the column size of Q_ORDER
 New Fields: 
*/

ALTER TABLE Q_CHOICE ALTER COLUMN Q_ORDER NUMERIC(3,0) NOT NULL;
