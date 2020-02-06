/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 02/06/2020
   versions: WEB
      issue: 39596
       desc: Added to new fields in G_CONTRACT for showing Date Revised in Project to Plan Approval List
 New Fields: REVISED_BY , DATE_REVISED	
*/



ALTER TABLE G_CONTRACT ADD REVISED_BY VARCHAR2(8 CHAR) NULL;
ALTER TABLE G_CONTRACT ADD DATE_REVISED DATE NULL;