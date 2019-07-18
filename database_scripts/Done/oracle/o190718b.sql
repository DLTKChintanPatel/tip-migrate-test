/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/18/2019
	versions: WEB
      issue: 
       desc: 
 New Fields: SHELF_LIFE_WIP_EXPIRATION_DATE
*/

ALTER TABLE TCM_INVENTORY ADD SHELF_LIFE_WIP_EXPIRATION_DATE DATE;

Insert Into SQL_UPDATE values ('o190718b', '7.10.10', SYSDATE, SYSDATE);
