/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 07/03/2019
   versions: WEB
      issue: 
       desc: Adding Work Center Description to the nc and ca query builder
 New Fields: 
*/

INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (834, 'WORK_CENTER_DESCRIPTION', 'NC_INFO_GROUP', 'text', 'G_WORK_CENTER.WC_DESC');

INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES ('NC', 834, 93);

INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (835, 'WORK_CENTER_DESCRIPTION', 'CA_INFO_GROUP', 'text', 'G_WORK_CENTER.WC_DESC');

INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES ('CA', 835, 85);
