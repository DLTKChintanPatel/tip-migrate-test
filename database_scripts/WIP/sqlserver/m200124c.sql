/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/24/2020
      issue: TQ-1953
       desc: Add ALTERNATE to the G_ROUTE_CODE table unique index.
*/

DROP INDEX G_ROUTE_CODE.G_ROUTE_CODE001
CREATE UNIQUE INDEX "G_ROUTE_CODE001" ON "G_ROUTE_CODE" ("ROUTE_CODE", "ROUTING_SEQUENCE_ID", "ROUTE_REV", "ROUTE_NUMBER", "BUSINESS_UNIT", "PLAN_NUMBER", "PLAN_REVISION", "MRP_ROUTE_REV", "ALTERNATE") 