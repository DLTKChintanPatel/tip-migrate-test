/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/18/2019
   versions: WEB
      issue: 
       desc: Create MATERIAL_EXPIR_SUP_OVERRIDE table
 New Fields: 	
*/

CREATE TABLE MATERIAL_EXPIR_SUP_OVERRIDE(
  MOD_LINK_FROM nvarchar(20) NOT NULL,
  MOD_LINK_PK numeric(10,0) NOT NULL,
  MOD_LINK_REV numeric(10,0),
  OVERRIDE_MTSN numeric(10,0) NOT NULL,
  OVERRIDE_ATTACHMENT_GRP numeric(10,0) NOT NULL,
  WHO_APPROVED nvarchar(8) NOT NULL,
  DATE_APPROVED datetime NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  OVERRIDDEN_FOR nvarchar(8)
);

Insert Into SQL_UPDATE values ('m190718a', '7.10.10', GETDATE(), GETDATE());
