/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/27/2019
    versions: WEB
      issue: 
       desc: Add additional fields to the G_HOST_VENDOR... tables for capturing errors
*/

ALTER TABLE G_HOST_VENDOR_COMMODITY_STATUS ADD ERROR_CODE NUMERIC(1,0);
ALTER TABLE G_HOST_VENDOR_COMMODITY_STATUS ADD ERROR_MSG NVARCHAR(MAX);

ALTER TABLE G_HOST_VENDOR_PART_STATUS ADD ERROR_CODE NUMERIC(1,0);

Insert Into SQL_UPDATE values ('m190827d', '7.10.11', GETDATE(), GETDATE());
