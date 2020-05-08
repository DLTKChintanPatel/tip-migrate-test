/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 05/08/2020
   versions: 10.0.0.12
      issue: 40989
       desc: force uppercase to Upper Part Number field in SN.
*/


UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 697;