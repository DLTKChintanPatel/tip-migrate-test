/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley Shelton
       date: 10/08/2019
       issue: 36769
       desc: Extends Skill Level to 20 Characters 
*/
ALTER TABLE G_INSP_SKILL_LEVEL MODIFY SKILL_LEVEL VARCHAR (20 CHAR);
ALTER TABLE G_INSP_SKILL_LEVEL_AUDIT MODIFY SKILL_LEVEL VARCHAR (20 CHAR);