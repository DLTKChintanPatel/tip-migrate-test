/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: COOLER_LIFE_MINUTES, COOLER_LIFE_WARNING_MINUTES, COOLER_EXPIRATION_DATE, REMAINING_COOLER_MINUTES, STORAGE_TYPE
*/

alter table G_ITEM_MASTER_EXT add COOLER_LIFE_MINUTES number(10,0);

alter table G_ITEM_MASTER_EXT add COOLER_LIFE_WARNING_MINUTES number(10,0);

alter table IM_MATERIAL_ALLOCATION add COOLER_EXPIRATION_DATE datetime;

alter table IM_MATERIAL_ALLOCATION add REMAINING_COOLER_MINUTES number(10,0);

alter table GT_MASTER add STORAGE_TYPE varchar2(7 char);
update GT_MASTER set STORAGE_TYPE = 'N/A' where STORAGE_TYPE IS NULL;

alter table GT_MASTER_HIST add STORAGE_TYPE varchar2(7 char);
update GT_MASTER_HIST set STORAGE_TYPE = 'N/A' where STORAGE_TYPE IS NULL;

alter table TCM_TRANSACTION add STORAGE_TYPE varchar2(7 char);