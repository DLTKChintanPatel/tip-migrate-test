/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/22/2019
   versions: 7.10.9
      issue: 
       desc: Added a dropdown item 'Item Number' in query builder for 'Inventory Master' screen.
 New Fields: 	
*/

insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('TCM', 23, 748, 'TCM_INFO_GROUP');