/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: TQ-168
       desc: 
 New Fields: G_UI_ELEMENTS_REVISION
*/

ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD G_UI_ELEMENTS_REVISION numeric(10,0);

Insert Into SQL_UPDATE values ('m190730b', '7.10.10', GETDATE(), GETDATE());
