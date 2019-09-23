/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/19/2019
    versions: WEB
      issue: 
       desc:
*/


DROP INDEX TCM_INVENTORY0001;

CREATE UNIQUE INDEX TCM_INVENTORY0001 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, PART_NUMBER ,BUSINESS_UNIT);

Insert Into SQL_UPDATE values ('o190919a', '10.0.0.06', SYSDATE, SYSDATE); 