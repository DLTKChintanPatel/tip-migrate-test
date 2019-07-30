/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/30/2019
   versions: WEB
      issue: TQ-168
       desc: 
 New Fields: G_UI_ELEMENTS_REVISION
*/

alter table G_UI_RECORDS_TO_ELEMENTS add G_UI_ELEMENTS_REVISION NUMBER (10,0);
