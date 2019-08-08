/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: Create MATERIAL_EXPIR_SUP_OVERRIDE table
 New Fields: 	
*/

DROP TABLE MATERIAL_EXPIR_SUP_OVERRIDE;

CREATE TABLE MATERIAL_EXPIR_SUP_OVERRIDE(
  MATERIAL_EXPIR_SUP_OVERRIDE_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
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
 
Alter Table MATERIAL_EXPIR_SUP_OVERRIDE Add Constraint MATERIAL_EXPIR_SUP_OVERRIDE_PK Primary Key (MATERIAL_EXPIR_SUP_OVERRIDE_PK);

Insert Into SQL_UPDATE values ('m190806e', '7.10.10', GETDATE(), GETDATE());
