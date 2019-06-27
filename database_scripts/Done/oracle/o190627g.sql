/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: ACTIVATE_SUB_TIER_SUPPLIER, USES_SUB_TIER_SUPPLIERS
*/

alter table RI_SETUP add ACTIVATE_SUB_TIER_SUPPLIER varchar2(1 char);
update RI_SETUP set ACTIVATE_SUB_TIER_SUPPLIER = 'D' where ACTIVATE_SUB_TIER_SUPPLIER is null;

alter table SR_PART_NUMBER_STATUS add USES_SUB_TIER_SUPPLIERS varchar2(1 char);
update SR_PART_NUMBER_STATUS set USES_SUB_TIER_SUPPLIERS = 'F' where USES_SUB_TIER_SUPPLIERS is null;
