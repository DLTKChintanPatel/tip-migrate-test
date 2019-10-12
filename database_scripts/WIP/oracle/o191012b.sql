/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/10/2019
   versions: WEB
      issue: 
       desc: Add PLANNING_APPROVAL_TYPE to G_WORK_ORDERS table. 
 New Fields: 	
*/

ALTER TABLE G_WORK_ORDERS ADD PLANNING_APPROVAL_TYPE VARCHAR2(50 char);