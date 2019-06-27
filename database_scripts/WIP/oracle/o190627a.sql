/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: TQ-101
       desc: Modification of stage table for Repair order agent
*/


alter table STG_REPAIR_ORDER alter column WORK_ORDER VARCHAR2(50 char) NULL;
alter table STG_REPAIR_ORDER modify WORK_ORDER VARCHAR2(80 char);
alter table STG_REPAIR_ORDER alter column HOST_MRP_TYPE VARCHAR2(12 char) NOT NULL;
alter table STG_REPAIR_ORDER modify HOST_MRP_TYPE default 'TIPQA';