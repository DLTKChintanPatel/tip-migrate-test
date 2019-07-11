/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 07/11/2019
    versions: WEB
      issue: 37146
       desc: Correct issue where SM query builder wasn't loading the Audit Type list
*/

UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'amType' WHERE ID = 22;

Insert Into SQL_UPDATE values ('m190711e', '7.10.10', GETDATE(), GETDATE());
