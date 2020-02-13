/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/12/2020
   versions: WEB
      issue: 39428
       desc: Modified STG_COMM_CODE table
*/

-- add the default constraints
ALTER TABLE STG_COMM_CODE MODIFY TRANS_TYPE DEFAULT 'A'
ALTER TABLE STG_COMM_CODE MODIFY R_STATUS DEFAULT 'A'