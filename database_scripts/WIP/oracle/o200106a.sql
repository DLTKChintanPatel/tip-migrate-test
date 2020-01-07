/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/06/2020
   versions: 
      issue: 
       desc: Add additional Q_TYPE_FIELD for TCM View Allocations
 New Fields: 
*/

INSERT INTO Q_FIELD VALUES(884, 'SUPPRESS_MAT_ALLOC_TO_HOST', 'IM_VIEW_ALLOC_INFO_GROUP', 'trueFalse', 'IM_MATERIAL_ALLOCATION.SUPPRESS_MAT_ALLOC_TO_HOST','F');
INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('IM_VIEW_ALLOC', 884, 29, 'IM_VIEW_ALLOC_INFO_GROUP', 'trueFalse');