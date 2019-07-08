/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: TQ-99
       desc: New column for store VENDOR_SITE_ID
*/

ALTER TABLE STG_VENDOR_SITES ADD HOST_SITE_ID varchar2(40 char);
