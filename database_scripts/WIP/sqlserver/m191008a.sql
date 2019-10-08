/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley Shelton
       date: 10/08/2019
       issue: 36769
       desc: Extends Skill Level to 20 Characters 
*/
ALTER TABLE G_INSP_SKILL_LEVEL ALTER COLUMN SKILL_LEVEL nvarchar (20);
ALTER TABLE G_INSP_SKILL_LEVEL_AUDIT ALTER COLUMN SKILL_LEVEL nvarchar (20);