/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan Patel
       date: 05/11/2020
   versions: 10.0.0.12
      issue: 40989
       desc: force uppercase to [Upper Serial Number, Lower Serial Number, Upper Lot code, Lower Part Number] fields in SN Traceable configuration Find query.
*/

	UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID IN (698, 700, 725, 726);

