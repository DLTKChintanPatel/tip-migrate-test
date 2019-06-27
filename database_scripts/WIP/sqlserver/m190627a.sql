/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: TQ-101
       desc: Modification of stage table for Repair order agent
*/


alter table STG_REPAIR_ORDER alter column WORK_ORDER nvarchar(50) NULL;
alter table STG_REPAIR_ORDER alter column WORK_ORDER nvarchar(80);
alter table STG_REPAIR_ORDER alter column HOST_MRP_TYPE nvarchar(12) NOT NULL;
ALTER TABLE STG_REPAIR_ORDER ADD DEFAULT('TIPQA') FOR HOST_MRP_TYPE;