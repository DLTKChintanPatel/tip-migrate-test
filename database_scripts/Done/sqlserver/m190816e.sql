/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: mwi
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: 
*/ 

insert into q_join (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) values ('RI_SUB_TIER_ASSOCIATION', 'RI', 'JOIN RI_SUB_TIER_ASSOCIATION ON RI_SUB_TIER_ASSOCIATION.RI_RECORD_PK = RI_RECORD.RI_RECORD_PK', 1);

Insert Into SQL_UPDATE values ('m190816e', '7.10.11', GETDATE(), GETDATE());
