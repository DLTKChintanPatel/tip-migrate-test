/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/10/2019
   versions: WEB
      issue: TQ-1183
       desc: Add new query field for SFE Work Order
 New Fields: PRIORITY	
*/

-- insert new field for Sfe Work order query builder; setting the ID as max ID in t_gd_ots + 1 i.e 872
INSERT INTO dbo.Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD,FORCE_UPPER)
VALUES (872,'PRIORITY','SFE_WO_GROUP','SFEpriority','SFE_PRIORITY.PRIORITY','T');

-- insert the field into type field and set the order
INSERT INTO dbo.Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME)
VALUES ('SFE_WO',872,251,'SFE_WO_GROUP','SFEpriority');

-- insert the field into operation group and sql to fetch the choices for the field
INSERT INTO dbo.Q_OP_GROUP (NAME,QUERY)
VALUES ('SFEpriority','SELECT PRIORITY as "VAL" FROM SFE_WORK_ORDER_PRIORITY where business_unit in (:buList) and r_status = ''A'' ORDER BY PRIORITY_SEQUENCE');

-- allowed operations, setting the ID to the max + 1; the max ID in t_gd_ots was 305
INSERT INTO dbo.Q_OPERATION (ID,DISPLAY_KEY,Q_OP_GROUP_NAME,TEMPLATE,VALUE_TYPE,VALUE_ALLOWED)
VALUES ('306','WHICH_IS_BLANK','SFEpriority','(col is null or col = '''')','text','F');

INSERT INTO dbo.Q_OPERATION (ID,DISPLAY_KEY,Q_OP_GROUP_NAME,TEMPLATE,VALUE_TYPE,VALUE_ALLOWED)
VALUES ('307','EQUALS','SFEpriority','col = ''snip''','choice','T');
