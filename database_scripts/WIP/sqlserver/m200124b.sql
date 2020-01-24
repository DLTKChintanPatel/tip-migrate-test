/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/23/2020
      issue: TQ-1953
       desc:  Adding MRP_ROUTE_REV and ALTERNATE column in SN_SPEC_INSTRUCTIONS entity
*/
ALTER TABLE SN_SPEC_INSTRUCTIONS ADD MRP_ROUTE_REV varchar(6) NULL;
ALTER TABLE SN_SPEC_INSTRUCTIONS ADD ALTERNATE varchar(10) NULL;