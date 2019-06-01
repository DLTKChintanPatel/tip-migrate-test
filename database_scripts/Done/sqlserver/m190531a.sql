/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/31/2019
   versions: WEB
      issue: 
       desc: Add a choice for CAstatus of VOID for query builder
 New Fields: 
*/

insert into q_choice (op_id, q_order, q_value, display_key) values ('172', 7, 'VD', 'VD');
