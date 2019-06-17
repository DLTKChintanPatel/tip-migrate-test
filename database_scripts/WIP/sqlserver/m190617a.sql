/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2019
   versions: WEB
      issue: 
       desc: Add column to  DFLT_OPN_CNTNR_TRNCTN  TCM_INV_STAT table.
 New Fields: 
*/


Alter Table TCM_INV_STAT Add Column DFLT_OPN_CNTNR_TRNCTN nvarchar(1)
