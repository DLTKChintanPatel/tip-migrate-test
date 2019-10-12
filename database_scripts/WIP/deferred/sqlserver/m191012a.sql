/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/12/2019
   versions: WEB
      issue: TQ-1163
       desc: alter unique index of G_ROUTE_CODE table
 New Fields: 
*/

DROP INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE

CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION)