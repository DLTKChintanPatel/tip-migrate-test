/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: WEB
      issue: 
       desc: Add Revised by and Date Revised columns into Factory code, defect location, design authority and fracas identifier tables
 New Fields: REVISED_BY, DATE_REVISED
*/

ALTER TABLE G_DESIGN_AUTHORITY ADD REVISED_BY nvarchar(8) null;
ALTER TABLE G_DESIGN_AUTHORITY ADD DATE_REVISED datetime null;

ALTER TABLE G_FACTORY_CODE ADD REVISED_BY nvarchar(8) null;
ALTER TABLE G_FACTORY_CODE ADD DATE_REVISED datetime null;

ALTER TABLE G_FRACAS_IDENTIFIER ADD REVISED_BY nvarchar(8) null;
ALTER TABLE G_FRACAS_IDENTIFIER ADD DATE_REVISED datetime null;

ALTER TABLE G_DEFECT_LOCATION ADD REVISED_BY nvarchar(8) null;
ALTER TABLE G_DEFECT_LOCATION ADD DATE_REVISED datetime null;

