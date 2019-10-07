/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Paul
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: this script fixes a problem with a default value in the java code for the GT_MASTER.USE_AS_FREQ_ADJ field (was defaulting a T/F field to 'A'
*/

update gt_master set use_as_freq_adj = 'F' where use_as_freq_adj <> 'T' and use_as_freq_adj <> 'F';

Insert Into SQL_UPDATE values ('m190816c', '7.10.11', GETDATE(), GETDATE());
