/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/04/2019
   versions: WEB
      issue: 
       desc: Add content memo to G_NOTIFICATION_TEMPLATE 
 New Fields: 
*/

ALTER TABLE G_NOTIFICATION_TEMPLATE ADD CONTENT NVARCHAR(MAX);
ALTER TABLE G_NOTIFICATION_TEMPLATE DROP COLUMN CONTENT_MTSN;

Insert Into SQL_UPDATE values ('m190804a', '7.10.10', GETDATE(), GETDATE());
