/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 17/09/2019
   versions: web
      issue: TQ-681
       desc: Added new column MATERIAL_TRANSACTION to G_BUSINESS_UNIT to table
 New Fields: MATERIAL_TRANSACTION	
*/

ALTER TABLE G_BUSINESS_UNIT ADD MATERIAL_TRANSACTION nvarchar(1) DEFAULT 'F';
UPDATE G_BUSINESS_UNIT SET MATERIAL_TRANSACTION = 'F' WHERE MATERIAL_TRANSACTION IS NULL;