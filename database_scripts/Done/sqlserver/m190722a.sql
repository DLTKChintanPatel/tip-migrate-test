/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/22/2019
    versions: 7.10.10
      issue: 35655
       desc: Add Export Classification fields to AC_EXPORT_LICENSE and AUDIT
*/

alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_US nvarchar(50);
alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_UK nvarchar(50); 

alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_US nvarchar(50);
alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_UK nvarchar(50); 

Insert Into SQL_UPDATE values ('m190722a', '7.10.10', GETDATE(), GETDATE());
