/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/16/2019
   versions: 7.10.10
      issue: 
       desc: 
 New Fields: 
*/

ALTER TABLE STG_PROJECT DROP COLUMN APPLIES_TO_FRACAS;

ALTER TABLE G_AGENT_LOG_DETAIL ADD AGENT_LOG_DETAIL_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL;

alter table G_AGENT_LOG_DETAIL add constraint G_AGENT_LOG_DETAIL_PK Primary Key(AGENT_LOG_DETAIL_ID);

Insert Into SQL_UPDATE values ('m190716a', '7.10.10', GETDATE(), GETDATE());
