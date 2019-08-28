/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/26/2019
   versions: 
      issue: 
       desc: Added a dropdown item 'Shelf Life WIP Expiration Date' in query builder for 'Inventory Master' screen.
 New Fields: 	
*/

Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (870, 'SHELF_LIFE_WIP_EXPIRATION_DATE', 'TCM_INFO_GROUP', 'date', 'TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE');
Insert into Q_TYPE_FIELDS (Q_TYPE, Q_ORDER, Q_FIELD_ID, GROUPING_KEY) values('TCM', 24, 870, 'TCM_INFO_GROUP');

Insert Into SQL_UPDATE values ('m190826b', '7.10.11', GETDATE(), GETDATE());
