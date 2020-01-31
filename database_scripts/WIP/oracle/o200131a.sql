/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/31/2020
   versions: WEB
      issue: TQ-2010
       desc: Added HOST_MRP_TYPE column to STG_OPERATION
 New Fields: HOST_MRP_TYPE
*/

ALTER TABLE STG_OPERATION ADD HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT 'TIPQA' NOT NULL