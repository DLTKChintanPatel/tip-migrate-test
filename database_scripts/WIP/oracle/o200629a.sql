/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Chintan
       date: 06/29/2020
   versions: 10.0.0.13
      issue: TWJ-126
       desc: changed value type [number] of nextEscDate field
*/


  UPDATE CONDITIONAL_OPERATION SET VALUE_TYPE = 'number' where OP_GROUP_NAME = 'nextEscDate';
