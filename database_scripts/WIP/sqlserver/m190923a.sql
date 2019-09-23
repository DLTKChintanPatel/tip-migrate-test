/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/22/2019
   versions: WEB
      issue: 
       desc: Add new column for G_OPERATION_EXT as constraint
 New Fields: OPERATION_EXT_ID
*/


ALTER TABLE G_OPERATION_EXT ADD OPERATION_EXT_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL;

ALTER TABLE G_OPERATION_EXT ADD constraint G_OPERATION_EXT_PK Primary Key(OPERATION_EXT_ID);
