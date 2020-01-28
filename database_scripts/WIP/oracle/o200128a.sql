/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/28/2020
      issue: TQ-1953
       desc: Populate MRP_ROUTE_REV and ALTERNATE of G_ROUTE_OPERATION_STEPS from matching G_ROUTE_CODE
*/

UPDATE G_ROUTE_OPERATION_STEPS 
SET    ( MRP_ROUTE_REV, ALTERNATE ) = (SELECT MRP_ROUTE_REV, 
                                              ALTERNATE 
                                       FROM   G_ROUTE_CODE 
                                       WHERE 
              G_ROUTE_CODE.ROUTE_CODE = G_ROUTE_OPERATION_STEPS.ROUTE_CODE 
              AND G_ROUTE_CODE.BUSINESS_UNIT = 
                  G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT 
              AND G_ROUTE_CODE.ROUTE_NUMBER = 
                  G_ROUTE_OPERATION_STEPS.ROUTE_NUMBER 
              AND G_ROUTE_CODE.ROUTING_SEQUENCE_ID = 
                  G_ROUTE_OPERATION_STEPS.ROUTING_SEQUENCE_ID 
              AND G_ROUTE_CODE.PLAN_NUMBER = G_ROUTE_OPERATION_STEPS.PLAN_NUMBER 
              AND G_ROUTE_CODE.PLAN_REVISION = 
                  G_ROUTE_OPERATION_STEPS.PLAN_REVISION 
              AND G_ROUTE_CODE.ROUTE_REV = G_ROUTE_OPERATION_STEPS.ROUTE_REV)