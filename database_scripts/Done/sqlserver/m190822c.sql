/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/22/2019
   versions: WEB
      issue: 
       desc: change fields for tool number to use uppercase for QB queries.
 New Fields: 
*/

update q_field set force_upper = 'T' where id in (237, 542, 614, 769);

Insert Into SQL_UPDATE values ('m190822c', '7.10.11', GETDATE(), GETDATE());
