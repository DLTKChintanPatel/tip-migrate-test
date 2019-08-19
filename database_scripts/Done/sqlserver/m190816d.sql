/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: mwi
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: Correct table name
*/ 

update q_field set DB_FIELD = 'RI_SUB_TIER_ASSOCIATION.SUB_TIER_SUPPLIER_NAME' where id = 830;
update q_field set DB_FIELD = 'RI_SUB_TIER_ASSOCIATION.SUB_TIER_SUPPLIER_NUMBER' where id = 831;

Insert Into SQL_UPDATE values ('m190816d', '7.10.11', GETDATE(), GETDATE());
