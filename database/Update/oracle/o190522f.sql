/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/22/2019
   versions: 7.10.9
      issue: 
       desc: Update Query Builder values
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190522f';
  res := update_begin_step(filename, '7.10.9');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		Execute Immediate
		'delete from q_field where id < 100000';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1, ''SUPPLIER_NAME'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR.V_NAME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (2, ''SUPPLIER_NUMBER'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR.V_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (3, ''SUPPLIER_TYPE'', ''SUPPLIER_INFO_GROUP'', ''suptype'', ''G_VENDOR.V_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (4, ''SR_CATEGORY'', ''SUPPLIER_INFO_GROUP'', ''srcat'', ''G_VENDOR.SR_CATEGORY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (5, ''PARENT_SUPPLIER'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR.PARENT_V_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (6, ''SUBTIER_SUPPLIER'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR.PARENT_V_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (7, ''SM_SUPPLIER_STATUS'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR.SUPPLIER_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (8, ''SM_MRP_STATUS'', ''SUPPLIER_INFO_GROUP'', ''mrp'', ''G_VENDOR.V_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (9, ''PROCESS_CODE'', ''RELATION_INFO_GROUP'', ''text'', ''SR_P_CODES.PROCESS_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (10, ''COMMODITY_CODE'', ''RELATION_INFO_GROUP'', ''text'', ''SR_COMMODITY_STATUS.COMM_REF_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (11, ''CITY'', ''RELATION_INFO_GROUP'', ''text'', ''G_VENDOR_SITES.CITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (12, ''STATE'', ''RELATION_INFO_GROUP'', ''text'', ''G_VENDOR_SITES.STATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (13, ''ZIP'', ''RELATION_INFO_GROUP'', ''text'', ''G_VENDOR_SITES.ZIP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (14, ''PART_NUM_STATUS'', ''PART_INFO_GROUP'', ''text'', ''SR_PART_NUMBER_STATUS.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (15, ''DUNS_NUMBER'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR_SITES.ENTID_UN_DUNS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (16, ''CAGE_CODE'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR_SITES.ENTID_D_CAGE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (17, ''BUSINESS_UNIT'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR.BUSINESS_UNIT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (18, ''SITE_CODE'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR_SITES.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (19, ''HOST_ID'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR_SITES.HOST_SITE_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (20, ''CAPABILITY_CODE'', ''RELATION_INFO_GROUP'', ''text'', ''SR_P_CODES.STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (21, ''SEQUENCE_NUMBER'', ''AUDIT_INFO_GROUP'', ''number'', ''AM_RECORD.AMSN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (22, ''AUDIT_TYPE'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.AUDIT_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (23, ''DATE_AUDIT_DUE'', ''AUDIT_INFO_GROUP'', ''date'', ''AM_RECORD.SCHEDULED_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (24, ''DATE_STARTED'', ''AUDIT_INFO_GROUP'', ''date'', ''AM_RECORD.DATE_STARTED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (25, ''DATE_COMPLETED'', ''AUDIT_INFO_GROUP'', ''date'', ''AM_RECORD.DATE_COMPLETED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (26, ''AUDIT_STATUS'', ''AUDIT_INFO_GROUP'', ''auditStatus'', ''AM_RECORD.AUDIT_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (27, ''SUPPLIER'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (28, ''PROJECT'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (29, ''LOCATION_CODE'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (30, ''R_STATUS'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.R_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (31, ''AUDITED_BY'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.INSP_BY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (33, ''ASSIGNED_TO'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.ASSIGNED_TO'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (34, ''TO_BE_AUDITED'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.TO_BE_AUDITED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (35, ''NEXT_ESC_DATE'', ''AUDIT_INFO_GROUP'', ''date'', ''AM_RECORD.NEXT_ESC_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (36, ''LAST_ESC_LOGINID'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.LAST_ESC_LOGINID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (37, ''STARTED_BY'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.STARTED_BY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (38, ''PROGRAM_CODE'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.PROGRAM_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (39, ''CUSTOMER'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.CUSTOMER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (40, ''SITE_CODE'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (41, ''AUDIT_APPROVED'', ''AUDIT_INFO_GROUP'', ''tfOnly'', ''AM_RECORD.AUDIT_APPROVED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (42, ''APPROVED_BY'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.WHO_APPROVED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (43, ''DATE_APPROVED'', ''AUDIT_INFO_GROUP'', ''date'', ''AM_RECORD.DATE_APPROVED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (44, ''AM_RECORD_PK'', ''AUDIT_INFO_GROUP'', ''number'', ''AM_RECORD.AM_RECORD_PK'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (45, ''PART_GROUP'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_AUDIT_TO_PGRP.PART_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (46, ''PART_NUMBER'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_AUDIT_TO_PN.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (47, ''PROCESS_CODE'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_AUDIT_TO_PROC.PROCESS_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (48, ''COMMODITY_CODE'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_AUDIT_TO_COMM.COMM_REF_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (49, ''ASSIGNED_TO'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_WHO_RESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (50, ''ASSIGNEE_DEPARTMENT'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_DEPT_RESP '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (51, ''AUTHOR'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_INSPECTOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (52, ''BUYER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_BUYER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (53, ''CA_NUMBER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CANUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (54, ''COMMODITY_CODE'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_COMMODITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (55, ''CONTRACT'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (56, ''CUSTOMER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CUSTOMER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (57, ''DRAWING_NUMBER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_DRAW_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (58, ''END_ITEM_SN'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_END_ITEM_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (59, ''END_USE_PART_MODEL_NUMBER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_MODEL_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (60, ''FACTORY_CODE'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_FACTORY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (61, ''FRACAS_IDENTIFIER'', ''CA_INFO_GROUP'', ''fracasid'', ''CORRECT.FRACAS_IDENTIFIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (62, ''LOCATION_CODE'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (63, ''LOT_CODE'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.LOT_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (64, ''MFG_PART_NUMBER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.MFG_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (65, ''PART_CRITICALITY'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_PART_CRITICALITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (66, ''PRODUCT_GROUP'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.PRODUCT_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (67, ''PART_NUMBER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_PN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (68, ''PART_STANDARD_COST'', ''CA_INFO_GROUP'', ''number'', ''CORRECT.CA_PN_COST '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (69, ''PLANNER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.PLANNER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (70, ''PO_LINE_NUMBER'', ''CA_INFO_GROUP'', ''number'', ''CORRECT.CA_LN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (71, ''PO_NUMBER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_PO'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (72, ''PRIORITY'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_PRIORITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (73, ''PRIORITY_RATING'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_DOCUMENT_PRIORITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (74, ''PROD_SUB_GROUP'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.PRODUCT_SUBGROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (75, ''PROGRAM'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_PROGRAMCODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (76, ''PROJECT'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (77, ''RESP_APPROVAL'', ''CA_INFO_GROUP'', ''text'', ''CA_APPR.PRESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (78, ''SALES_ORDER_NUM'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.SALES_ORDER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (79, ''SALES_ORDER_LINE'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.SALES_ORDER_LINE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (80, ''SITE_CODE'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (81, ''CA_STATUS'', ''CA_INFO_GROUP'', ''CAstatus'', ''CORRECT.CA_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (82, ''SUBSCRIBED_DEPT'', ''CA_INFO_GROUP'', ''text'', ''AC_IDS_BUM.DEPT_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (83, ''SUMMARY'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_SUMMARY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (84, ''SUPPLIER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (85, ''SUPPLIER_PART_NUMBER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_SUP_PN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (86, ''CA_TYPE'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (87, ''UNIT_EFFECTIVE'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_EFFECT_UNIT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (88, ''WORK_CENTER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.WORK_CENTER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (89, ''WORK_ORDER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (90, ''WORK_SUPERVISOR'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.WORK_SUPERVISOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (91, ''FRACAS_IDENTIFIER'', ''AUDIT_INFO_GROUP'', ''fracasid'', ''AM_RECORD.FRACAS_IDENTIFIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (92, ''PO_NUMBER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.PO_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (93, ''PO_LINE_NUMBER'', ''SI_INFO_GROUP'', ''number'', ''RI_RECORD.LINE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (94, ''PO_LINE_STATUS'', ''SI_INFO_GROUP'', ''text'', ''RI_PO_LINE_ITEM.PO_LINE_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (95, ''PURCHASE_TYPE'', ''SI_INFO_GROUP'', ''text'', ''RI_PO_LINE_ITEM.PURCHASE_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (96, ''RELEASE_NUM'', ''SI_INFO_GROUP'', ''number'', ''RI_RECORD. RELEASE_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (97, ''SUPPLIER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (98, ''PART_NUMBER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (99, ''ALT_PART_NUMBER'', ''SI_INFO_GROUP'', ''text'', ''RI_PO_LINE_ITEM.ALT_MAT_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (100 ,''MFG_PART_NUMBER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.MFG_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (101 ,''SUPPLIER_PART_NUMBER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.SUPPLIER_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (102 ,''PART_FAMILY'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.PART_FAMILY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (103 ,''PART_CRITICALITY'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.PART_CRITICALITY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (104 ,''COMMODITY_CODE'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.COMM_REF_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (105 ,''PART_GROUP'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.PART_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (106 ,''SITE_CODE'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (107 ,''ROUTE_CODE'', ''SI_INFO_GROUP'', ''text'', ''RI_PO_LINE_ITEM.ROUTE_CODE_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (108 ,''DATE_PROCESSED'', ''SI_INFO_GROUP'', ''date'', ''RI_PO_LINE_ITEM.PROCESS_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (109 ,''INSPECTION_REQUIRED'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.INSP_REQUIRED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (110 ,''PLANNING_STATUS'', ''SI_INFO_GROUP'', ''text'', ''RI_PO_LINE_ITEM.PLANNING_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (111 ,''CONTRACT_HEADER'', ''SI_INFO_GROUP'', ''text'', ''RI_PO_LINE_ITEM.CONTRACT_HEADER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (112 ,''CONTRACT_LINE_ITEM'', ''SI_INFO_GROUP'', ''number'', ''RI_PO_LINE_ITEM.CONTRACT_LINE_ITEM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (113 ,''PO_PRIORITY_RATING'', ''SI_INFO_GROUP'', ''text'', ''RI_PO_LINE_ITEM.PRIORITY_RATING'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (114 ,''TRANSACTION_STATUS'', ''SI_INFO_GROUP'', ''text'', ''RI_PO_LINE_ITEM.TRANSTAT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (115, ''NC_NUMBER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NCNUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (116, ''PART_NUMBER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_PN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (117, ''END_USE_PART_MODEL_NUM'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_MODEL_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (118, ''COMMODITY_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_COMMODITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (119, ''ASSIGNED_TO'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_WHO_RESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (120, ''RECEIVER_NUMBER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_REC_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (121, ''WORK_ORDER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (122, ''PO_NUMBER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_PO'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (123, ''PO_LINE_NUMBER'', ''NC_INFO_GROUP'', ''number'', ''NONCONFORM.NC_LN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (124, ''RELEASE_NUM'', ''NC_INFO_GROUP'', ''number'', ''NONCONFORM.RELEASE_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (125, ''CUSTOMER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.CUSTOMER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (126, ''FACTORY_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_FACTORY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (127, ''SUPPLIER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (128, ''SITE_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (129, ''LOCATION_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (130, ''BIN_LOC_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.BIN_LOCATION_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (131, ''AUTHOR'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_INSPECTOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (132, ''NC_STATUS'', ''NC_INFO_GROUP'', ''NCstatus'', ''NONCONFORM.NC_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (133, ''APPROVED_BY'', ''NC_INFO_GROUP'', ''text'', ''NC_APPR.APPROVEDBY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (134, ''CONTRACT'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (135, ''PROJECT'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (136, ''PRIORITY_RATING'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_PRIORITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (137, ''CUSTOMER_NC_NUM'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM. CUSTOMER_NCNUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (138, ''PROGRAM_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_PROGRAMCODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (139, ''LOT_QUANTITY'', ''NC_INFO_GROUP'', ''number'', ''NONCONFORM.NC_LOT_QTY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (140, ''QUANTITY_NONCONFORMING'', ''NC_INFO_GROUP'', ''number'', ''NONCONFORM.NC_QTY_NC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (141, ''PROCESS_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.PROCESS_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (142, ''WORK_CENTER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.WORK_CENTER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (143, ''DRAWING_NUMBER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_DRAW_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (144, ''ASSIGNED_TO'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CA_WHO_RESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (145, ''PART_STANDARD_COST'', ''NC_INFO_GROUP'', ''number'', ''NONCONFORM.NC_PN_COST'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (146, ''PART_EXTENDED_COST'', ''NC_INFO_GROUP'', ''number'', ''NONCONFORM.PART_EXTENDED_COST'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (147, ''DATE_CREATED'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.NC_DATE_CREAT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (148, ''DATE_DUE'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.DUE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (149, ''DATE_DISPOSITIONED'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.NC_DATE_DIS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (150, ''DATE_CLOSED'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.NC_DATE_CLS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (151, ''DATE_ESC_DUE'', ''NC_INFO_GROUP'', ''date'', ''NONCONFORM.NEXT_ESC_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (155, ''DATE_RESPONSE_DUE'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.CA_DATE_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (156, ''DATE_ACTION_DUE'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.CA_FLW_ACTION_DUE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (157, ''DATE_ESC_DUE'', ''CA_INFO_GROUP'', ''date'', ''CORRECT.NEXT_ESC_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (158, ''DATE_CREATED'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.CA_DATE_CREAT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (159, ''DATE_CLOSED'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.PROCESS_DATE_CLS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (160, ''RESP_EXT_DATE'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.CA_EXTENSION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (161, ''DATE_SI_DUE'', ''SI_DATE_GROUP'', ''date'', ''RI_RECORD.DATE_SOURCE_INSP_DUE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (162, ''DATE_MRP_NEEDED'', ''SI_DATE_GROUP'', ''date'', ''RI_RECORD.DUE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (163, ''DATE_SCHEDULED'', ''SI_DATE_GROUP'', ''date'', ''SR_RECEIVER.SCHEDULE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (164, ''DATE_PROMISED'', ''SI_DATE_GROUP'', ''date'', ''SR_RECEIVER.DATE_ORG_PROMISED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (165, ''WORK_ORDER'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (166, ''PART_NUMBER'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (167, ''PART_REVISION'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.PART_REVISION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (168, ''WORK_ORDER_STATUS'', ''SFE_WO_GROUP'', ''SFEwoStatus'', ''G_WORK_ORDERS.WORK_ORDER_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (169, ''DATE_ADDED_TO_SYSTEM'', ''SFE_WO_GROUP'', ''date'', ''G_WORK_ORDERS.ADDDATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (170, ''PROJECT'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (171, ''CONTRACT'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (172, ''ORDER_QUANTITY'', ''SFE_WO_GROUP'', ''number'', ''G_WORK_ORDERS.ORDER_QTY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (173, ''PLANNER'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.PLANNER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (174, ''WORK_ORDER_TYPE'', ''SFE_WO_GROUP'', ''SFEwoType'', ''G_WORK_ORDERS.WORK_ORDER_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (175, ''ACCT_CLASS_CODE'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.ACCT_CLASS_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (176, ''HOST_ORGANIZATION'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.HOST_ORGANIZATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (177, ''REPAIR_NUMBER'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.REPAIR_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (178, ''SERIAL_NUMBER'', ''SFE_WO_GROUP'', ''text'', ''G_SERIAL_ASSIGN.SERIALNUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (179, ''SUBJOB_NUMBER'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.SUBJOB_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (180, ''CUSTOMER'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.CUSTOMER_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (181, ''WORKORDER_PRIORITY'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.WO_PRIORITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (182, ''WORKORDER_OFFSET'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.WO_OFFSET'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (183, ''DATE_COMPLETE_SCHED'', ''SFE_WO_GROUP'', ''date'', ''G_WORK_ORDERS.SCH_COMPLETE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (184, ''PRODUCT_GROUP'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.PRODUCT_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (185, ''PROD_SUB_GROUP'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.PRODUCT_SUBGROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (186, ''FRACAS_IDENTIFIER'', ''SFE_WO_GROUP'', ''fracasid'', ''G_WORK_ORDERS.FRACAS_IDENTIFIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (187, ''WORK_SUPERVISOR'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.WORK_SUPERVISOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (188, ''ROUTE_CODE'', ''SFE_WO_GROUP'', ''text'', ''G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (189, ''ROUTING_NUMBER'', ''SFE_WO_GROUP'', ''number'', ''G_WORK_ORDERS.TEMPLATE_ROUTE_NUMBER_USED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (190, ''ROUTING_TYPE'', ''SFE_WO_GROUP'', ''SFEroutingType'', ''G_WORK_ORDERS.ROUTE_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (191, ''SERIAL_NUMBER'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.SERIALNUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (192, ''PART_NUMBER'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (193, ''WORK_ORDER'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (194, ''PART_REVISION'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.PART_REVISION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (195, ''LAST_OPERATION'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.LAST_OPERATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (196, ''LAST_STEP_ORDER'', ''SFE_TI_GROUP'', ''number'', ''SN_TRANS_CURR.STEP_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (197, ''LAST_SUB_STEP_ORDER'', ''SFE_TI_GROUP'', ''number'', ''SN_TRANS_CURR.STEP_ORDER_SUB'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (198, ''NEXT_OPERATION'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.NEXT_OPERATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (199, ''NEXT_STEP_ORDER'', ''SFE_TI_GROUP'', ''number'', ''SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (200, ''NEXT_SUB_STEP_ORDER'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (201, ''FACTORY_CODE'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.FACTORY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (202, ''LOCATION_CODE'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.LOCATE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (203, ''OPERATOR'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.OPERATOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (204, ''DATE_OPERATION'', ''SFE_TI_GROUP'', ''date'', ''SN_TRANS_CURR.OPDATETIME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (205, ''NC_NUMBER'', ''SFE_TI_GROUP'', ''number'', ''SN_TRANS_CURR.NCSN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (206, ''WORK_CENTER'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.WORK_CENTER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (207, ''LOT_CODE'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_CURR.LOT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (208, ''MACHINE_CODE'', ''SFE_MACH_GROUP'', ''text'', ''Q_SAVED_MACHINE.OWNER_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (209, ''APPLIES_TO_FRACAS'', ''NC_INFO_GROUP'', ''trueOnly'', ''SHAND_APP_TO_FRACAS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (210, ''APPLIES_TO_SR'', ''NC_INFO_GROUP'', ''trueFalse'', ''NC_TYPE_HIST.TYPE_SR_RATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (211, ''ASSIGNEE_DEPARTMENT'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_DEPT_RESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (212, ''BUYER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_BUYER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (213, ''END_ITEM_SN'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_END_ITEM_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (214, ''FRACAS_IDENTIFIER'', ''NC_INFO_GROUP'', ''fracasid'', ''NONCONFORM.FRACAS_IDENTIFIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (215, ''MANUFACTURER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.MANUFACTURER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (216, ''MANUFACTURER_PART_NUMBER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.MFG_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (217, ''NC_TYPE'', ''NC_INFO_GROUP'', ''ncType'', ''NONCONFORM.NC_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (218, ''OPERATION'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.OPERATION_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (219, ''PART_CRITICALITY_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_PART_CRITICALITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (220, ''PART_FAMILY'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.PART_FAMILY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (221, ''PHYSICAL_ACCOUNTABILITY'', ''NC_INFO_GROUP'', ''checkedStatus'', ''NONCONFORM.CHECKED_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (222, ''PLANNER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.PLANNER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (223, ''PRIORITY'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_PRIORITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (224, ''PROCEDURE_CODE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.GT_COMM_REF_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (225, ''PRODUCT_GROUP'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.PRODUCT_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (226, ''PROC_REC_COMP'', ''NC_INFO_GROUP'', ''typeSrClass'', ''NONCONFORM.CHECKED_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (227, ''RECEIVER_WO_COST'', ''NC_INFO_GROUP'', ''number'', ''SHAND_PURCH_PRICE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (228, ''REFERENCE_DOCUMENT'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_REFERENCE_DOC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (229, ''RESPONSIBLE_APPRO'', ''NC_INFO_GROUP'', ''text'', ''NC_APPR.PRESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (230, ''SALES_ORDER_LINE'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.SALES_ORDER_LINE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (231, ''SALES_ORDER_NUM'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.SALES_ORDER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (232, ''STEP_ORDER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.STEP_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (233, ''SUBSCRIBED_DEPT'', ''NC_INFO_GROUP'', ''text'', ''AC_IDS_BUM.DEPT_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (234, ''SUBSCRIBED_TO'', ''NC_INFO_GROUP'', ''text'', ''NC_SUBSCRIPTION_RELATION.LOGINID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (235, ''SUB_STEP_ORDER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.STEP_ORDER_SUB'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (236, ''SUMMARY'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_SUMMARY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (237, ''TOOL_NUMBER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.NC_TOOL_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (238, ''WORK_SUPERVISOR'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.WORK_SUPERVISOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (239, ''CANUMBER'', ''NC_LINE_GROUP'', ''text'', ''NCLINE.CANUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (240, ''CAUSE_CODE'', ''NC_LINE_GROUP'', ''text'', ''SHAND_CAUSE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (241, ''COMPLAINT_CODE'', ''NC_LINE_GROUP'', ''text'', ''NCLINE.COMPLAINT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (242, ''CORRECTIVE_ACTION_CODE'', ''NC_LINE_GROUP'', ''text'', ''NCLINE_C.CORR_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (243, ''DATE_REVISED'', ''NC_LINE_GROUP'', ''date'', ''SHAND_NDATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (244, ''DEFECT_CODE'', ''NC_LINE_GROUP'', ''text'', ''NCLINE.DEFECT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (245, ''DEFECT_LOCATION'', ''NC_LINE_GROUP'', ''text'', ''NCLINE.DEFECT_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (246, ''DISPOSITION_CODE'', ''NC_LINE_GROUP'', ''text'', ''NCLINE_D.DISPOSITION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (247, ''PROCESS_CODE'', ''NC_LINE_GROUP'', ''text'', ''NCLINE.PROCESS_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (248, ''REFERENCE_DESIGNATOR'', ''NC_LINE_GROUP'', ''text'', ''SHAND_REF_DESIGNATOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (249, ''REVISED_BY'', ''NC_LINE_GROUP'', ''text'', ''SHAND_WHO_MODIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (250, ''COMPONENT_PN'', ''NC_LINE_GROUP'', ''text'', ''SHAND_DISP_PN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (251, ''SUBTIER_SUPPLIER'', ''NC_LINE_GROUP'', ''text'', ''SHAND_SUBTIER_SUPP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (252, ''DATE_APPROVED'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.NC_DATE_APPR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (253, ''DATE_NC_CCA'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.NC_DATE_CCA'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (254, ''DATE_CHECKED_IN'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.DATE_CHECKED_IN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (255, ''DATE_CHECKED_OUT'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.DATE_CHECKED_OUT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (256, ''DATE_NC_PRE'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.NC_DATE_PRE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (257, ''DATE_RELEASED'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.DATE_RELEASED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (258, ''NC_DATE_MOD'', ''NC_DATE_GROUP'', ''date'', ''NONCONFORM.DATE_MODIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (259, ''ALLOCATE_TRACE'', ''NC_TRACE_GROUP'', ''trueOnly'', ''SHAND_NC_SERIAL'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (260, ''DATE_CODE'', ''NC_TRACE_GROUP'', ''text'', ''NC_SERIAL_MASTER.DATE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (261, ''HEAT_CODE'', ''NC_TRACE_GROUP'', ''text'', ''NC_SERIAL_MASTER.HEAT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (262, ''LOT_CODE'', ''NC_TRACE_GROUP'', ''text'', ''NC_SERIAL_MASTER.LOT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (263, ''SERIAL_NUMBER'', ''NC_TRACE_GROUP'', ''text'', ''NC_SERIAL_MASTER.SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (264, ''TRACE_CODE'', ''NC_TRACE_GROUP'', ''text'', ''NC_SERIAL_MASTER.TRACE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (265, ''FACTORY_CODE'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.FACTORY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (266, ''SCHEDULE_COMMENTS'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.SCHEDULE_COMMENTS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (267, ''SUMMARY'', ''AUDIT_INFO_GROUP'', ''text'', ''AM_RECORD.SUMMARY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (268, ''CANUMBER'', ''AUDIT_CRIT_GROUP'', ''text'', ''AM_RESULT.CA_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (269, ''CA_REQUIRED'', ''AUDIT_CRIT_GROUP'', ''tfOnly'', ''AM_RESULT.CA_REQUIRED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (270, ''CRITERIA_CODE'', ''AUDIT_CRIT_GROUP'', ''text'', ''AM_RESULT.CRIT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (271, ''CRITERIA_STATUS'', ''AUDIT_CRIT_GROUP'', ''text'', ''AM_RESULT.OPERATION_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (272, ''PASS_FAIL'', ''AUDIT_CRIT_GROUP'', ''passFailNa'', ''AM_RESULT.PF_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (273, ''COMMON_CRITERIA'', ''AUDIT_CRIT_GROUP'', ''trueOnly'', ''SHAND_COMMON_CRIT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (274, ''SPECIFIC_CRITERIA'', ''AUDIT_CRIT_GROUP'', ''trueOnly'', ''SHAND_SPECIFIC_CRIT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (275, ''APPLIES_TO_FRACAS'', ''CA_INFO_GROUP'', ''trueOnly'', ''SHAND_APP_TO_FRACAS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (276, ''APPLIES_TO_SR'', ''CA_INFO_GROUP'', ''tfOnly'', ''CA_TYPE_HIST.APPLIES_TO_SR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (277, ''CUSTOMER_CA_NUMBER'', ''CA_INFO_GROUP'', ''text'', ''CORRECT.CUSTOMER_CANUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (278, ''RELEASE_NUMBER'', ''CA_INFO_GROUP'', ''number'', ''CORRECT.RELEASE_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (279, ''REPEAT_DISCREPANCY'', ''CA_INFO_GROUP'', ''tfOnly'', ''CORRECT.REPEAT_DISCREPANCY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (280, ''SUBSCRIBED_TO'', ''CA_INFO_GROUP'', ''text'', ''CA_SUBSCRIPTION_RELATION.LOGINID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (281, ''TOPS_8D0'', ''CA_INFO_GROUP'', ''tfOnly'', ''CALINE_D.ERA_IMPLEMENTED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (282, ''TOPS_8D2'', ''CA_INFO_GROUP'', ''tfOnly'', ''CALINE_D.D2_PROBLEM_DEFINED '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (283, ''TOPS_8D3'', ''CA_INFO_GROUP'', ''tfOnly'', ''CALINE_D.CONTAIN_IMPLEMENTED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (284, ''TOPS_8D4'', ''CA_INFO_GROUP'', ''tfOnly'', ''CALINE_CA_CO.RCA_DEFINED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (285, ''TOPS_8D5'', ''CA_INFO_GROUP'', ''tfOnly'', ''CALINE_CA_CO.PCA_DEFINED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (286, ''TOPS_8D6'', ''CA_INFO_GROUP'', ''tfOnly'', ''CORRECT.PCA_EFFECTIVITY_VERIFIED '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (287, ''TOPS_8D7'', ''CA_INFO_GROUP'', ''tfOnly'', ''CORRECT.EFFECT_VERIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (288, ''TOPS_8D8'', ''CA_INFO_GROUP'', ''tfOnly'', ''CALINE_CLS.TEAM_RECOGNIZED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (289, ''TYPE_CLASSIFICATION'', ''CA_INFO_GROUP'', ''caTypeClass'', ''CA_TYPE.CA_TYPE_CLASS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (290, ''CUSTOMER_DUE_DATE'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.CUSTOMER_DUE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (291, ''DATE_IDENTIFIED'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.DATE_IDENTIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (292, ''DATE_RESPONSE_RECEIVED'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.DATE_RESPONSE_RECEIVED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (293, ''DATE_REVISED'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.DATE_MODIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (294, ''DATE_SUBMITTED_TO_CUSTOMER'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.DATE_SUBMIT_TO_CUST'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (295, ''DATE_VERIFIED'', ''CA_DATE_GROUP'', ''date'', ''CORRECT.CA_FLW_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (296, ''ACTION_DUE_WCA'', ''CA_LINE_GROUP'', ''date'', ''CALINE_CA_CO.ACTION_DUE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (297, ''APPROVED_BY'', ''CA_LINE_GROUP'', ''text'', ''CA_APPR.APPROVEDBY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (298, ''CATEGORY_CODE'', ''CA_LINE_GROUP'', ''text'', ''CALINE_D.CA_CATEGORY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (299, ''CAUSE_CODE'', ''CA_LINE_GROUP'', ''text'', ''CALINE_CA_CO.CAUSE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (300, ''CORRECTIVE_ACTION'', ''CA_LINE_GROUP'', ''tfOnly'', ''CALINE_CA_CO.CORRECTIVE_ACTION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (301, ''CORRECTIVE_ACTION_CODE'', ''CA_LINE_GROUP'', ''text'', ''CALINE_CA_CO.CORRECT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (302, ''COST_OF_QUALITY'', ''CA_LINE_GROUP'', ''number'', ''CALINE_CA_CO.COST_OF_QUALITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (303, ''DATA_CONTAINMENT_DUE'', ''CA_LINE_GROUP'', ''date'', ''CALINE_D.DATE_CONTAINMENT_DUE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (304, ''DATE_REVISED'', ''CA_LINE_GROUP'', ''date'', ''SHAND_DATE_REVISED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (305, ''DEFECT_LOCATION'', ''CA_LINE_GROUP'', ''text'', ''CALINE_D.DEFECT_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (306, ''HUMAN_FACTOR_CATEGORY'', ''CA_LINE_GROUP'', ''humanFactCat'', ''CALINE_CA_CO.HUMAN_FACTOR_CATEGORY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (307, ''PREVENT_ACTION'', ''CA_LINE_GROUP'', ''tfOnly'', ''CALINE_CA_CO.PREVENTIVE_ACTION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (308, ''PROCESS_CODE'', ''CA_LINE_GROUP'', ''text'', ''CALINE_D.PROCESS_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (309, ''REVISED_BY'', ''CA_LINE_GROUP'', ''text'', ''SHAND_REVISED_BY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (310, ''SUBTIER_SUPPLIER'', ''CA_LINE_GROUP'', ''text'', ''CALINE_CA_CO.SUBTIER_SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (311, ''TASK_PLAN_REQ'', ''CA_LINE_GROUP'', ''tfOnly'', ''CALINE_CA_CO.DETAIL_TASK_PLAN_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (312, ''APPLIES_TO_FRACAS'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR.APPLIES_TO_FRACAS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (313, ''BYPASS_FAI_ENG'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.BYPASS_FAI_ENGINEERING'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (314, ''BYPASS_FAI_MFG'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.BYPASS_FAI_MANUFACTURING'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (315, ''BYPASS_FAI_REP'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.BYPASS_FAI_REPAIR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (316, ''CERTIFIED_SUPPLIER'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SURVEY.CERTIFICATION_FLAG'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (317, ''COUNTRY'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR_SITES.COUNTRY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (318, ''DATE_SURVEY_DUE'', ''SUPPLIER_INFO_GROUP'', ''date'', ''G_VENDOR_SURVEY.SURVEY_NEXT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (319, ''PRINT_GROUP'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR_REPORT_SETUP.LETTER_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (320, ''SM_SUBTIER_TYPE'', ''SUPPLIER_INFO_GROUP'', ''subTierType'', ''G_VENDOR.SUBTIER_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (321, ''SURVEY_APPROVAL_CLASS'', ''SUPPLIER_INFO_GROUP'', ''text'', ''G_VENDOR_SURVEY.APP_CLASS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (322, ''TOOL_MFG_ONLY'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR.TOOL_MFG_ONLY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (323, ''ENTERPRISE_IDENTIFIER'', ''SUPPLIER_INFO_GROUP'', ''text'', ''SHAND_ENTERPRISE_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (324, ''IAC_D_CAGE_CODE'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_D_CAGE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (325, ''IAC_LB_ANSI_TI_220'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_LB_ANSI_TI_220'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (326, ''IAC_LD_DO_DAAC'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_LD_DO_DAAC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (327, ''IAC_LH_EHIBCC'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_LH_EHIBCC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (328, ''IAC_UN_DUNS'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_UN_DUNS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (329, ''IAC_EAN_UCC_0'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_0'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (330, ''IAC_EAN_UCC_1'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_1'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (331, ''IAC_EAN_UCC_2'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_2'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (332, ''IAC_EAN_UCC_3'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_3'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (333, ''IAC_EAN_UCC_4'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_4'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (334, ''IAC_EAN_UCC_5'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_5'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (335, ''IAC_EAN_UCC_6'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_6'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (336, ''IAC_EAN_UCC_7'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_7'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (337, ''IAC_EAN_UCC_8'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_8'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (338, ''IAC_EAN_UCC_9'', ''SUPPLIER_INFO_GROUP'', ''tfOnly'', ''G_VENDOR_SITES.IAC_EAN_UCC_9'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (339, ''CERT_REV_CODE'', ''RELATION_INFO_GROUP'', ''text'', ''SR_PN_CERT.PN_CERT_REV_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (340, ''PART_NUM_CERT'', ''RELATION_INFO_GROUP'', ''tfOnly'', ''SR_PN_CERT.CERTIFICATION_FLAG'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (341, ''SM_SUPPLIER_STATUS'', ''RELATION_INFO_GROUP'', ''text'', ''SR_PART_NUMBER_STATUS.SUPPLIER_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (342, ''ASSIGNED_TO'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.WHO_RESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (343, ''CONTRACT'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (344, ''CUSTOMER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.CUSTOMER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (345, ''DRAWING_NUMBER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.DRAWING_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (346, ''DRAWING_REVISION'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.DRAWING_REV'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (347, ''INSPECTED_BY'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.INSP_BY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (348, ''MANUFACTURER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.MANUFACTURER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (350, ''PART_REVISION'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.PART_REVISION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (351, ''PROJECT'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.WDS_PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (352, ''QTY_RECEIVED'', ''SI_INFO_GROUP'', ''number'', ''RI_RECORD.LOT_QTY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (353, ''REVISED_BY'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.WHO_MODIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (354, ''SALES_ORDER_LINE_NUMBER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.SALES_ORDER_LINE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (355, ''SALES_ORDER_NUMBER'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.SALES_ORDER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (356, ''SEQUENCE_NUMBER'', ''SI_INFO_GROUP'', ''number'', ''RI_RECORD.RISN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (357, ''STARTED_BY'', ''SI_INFO_GROUP'', ''text'', ''RI_RECORD.STARTED_BY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (358, ''DATE_INSP_STARTED'', ''SI_DATE_GROUP'', ''date'', ''RI_RECORD.DATE_INSP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (359, ''DATE_INSP_COMPLETE'', ''SI_DATE_GROUP'', ''date'', ''RI_RECORD.DATE_COMPLETED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (360, ''SERIAL_NUMBER'', ''SI_TRACE_GROUP'', ''text'', ''RI_SERIAL.RI_SERIAL_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (361, ''INSPECT_NUMBER'', ''SI_INFO_GROUP'', ''number'', ''RI_RECORD.RISN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (362, ''SM_SUPPLIER_NAME'', ''SI_INFO_GROUP'', ''text'', ''G_VENDOR.V_NAME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (363, ''ALTERNATE_REJECTION_DOCUMENT'', ''RI_INFO_GROUP'', ''text'', ''SHAND_ALT_REJECT_DOC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (364, ''APPLIES_TO_FRACAS'', ''RI_INFO_GROUP'', ''tfOnly'', ''G_ITEM_MASTER.APPLIES_TO_FRACAS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (365, ''BUYER'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.PART_BUYER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (366, ''COTS_ITEM'', ''RI_INFO_GROUP'', ''tfOnly'', ''G_ITEM_MASTER.COTS_ITEM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (367, ''DATE_RECEIVED'', ''RI_INFO_GROUP'', ''date'', ''RI_RECORD.DATE_REC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (368, ''DATE_SOURCE_INSERTED'', ''RI_INFO_GROUP'', ''date'', ''RI_RECORD.SRC_DATE_INSERTED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (369, ''PART_NUMBER_DESCRIPTION'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.PART_DESC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (370, ''DESIGN_AUTHORITY'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.DESIGN_AUTHORITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (371, ''END_USE_PART_MODEL_NUM'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.MODEL_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (372, ''FACTORY_CODE'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.FACTORY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (373, ''HAZMAT_CONTROLLED'', ''RI_INFO_GROUP'', ''trueFalse'', ''G_ITEM_MASTER.HAZMAT_CONTROLLED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (374, ''INSPECTION_PRIORITY'', ''RI_INFO_GROUP'', ''inspPriority'', ''RI_RECORD.INSP_PRIORITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (375, ''INSPECTION_REQUIRED'', ''RI_INFO_GROUP'', ''trueFalse'', ''RI_RECORD.INSP_REQUIRED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (376, ''INSPECTION_TYPE'', ''RI_INFO_GROUP'', ''inspType'', ''RI_RECORD.IITYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (377, ''INVENTORY_CODE'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.INV_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (378, ''ITEM_CLASS_CODE'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.CLASS_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (379, ''ITEM_TYPE'', ''RI_INFO_GROUP'', ''itemType'', ''G_ITEM_MASTER.ITEM_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (380, ''MSDS_NUMBER'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.MSDS_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (381, ''NATIONAL_STOCK_NUMBER'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.NATIONAL_STOCK_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (382, ''ON_HOLD'', ''RI_INFO_GROUP'', ''tfOnly'', ''G_ITEM_MASTER.PART_IS_ON_HOLD'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (383, ''PRODUCT_GROUP'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.PROD_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (384, ''PRODUCT_SUB_GROUP'', ''RI_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.PRODUCT_SUBGROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (385, ''RECEIVER_NUMBER'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.RECEIVER_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (386, ''SUPPLIER_SERIAL'', ''RI_INFO_GROUP'', ''text'', ''RI_TRANSACT.SUPPLIER_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (387, ''CRITERIA_CODE'', ''RI_CRITERIA_GROUP'', ''text'', ''RI_RESULT.CRIT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (388, ''CRITERIA_STATUS'', ''RI_CRITERIA_GROUP'', ''text'', ''RI_RESULT.OPERATION_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (389, ''DEFECT_CODE'', ''RI_CRITERIA_GROUP'', ''text'', ''RI_RESULT.DEFECT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (390, ''TYPE_OF_CRIT'', ''RI_CRITERIA_GROUP'', ''critType'', ''SHAND_CRITERIA_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (391, ''SERIAL_NUMBER'', ''RI_INFO_GROUP'', ''text'', ''RI_TRANSACT.BEGINNING_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (392, ''APPROVAL_STATUS'', ''DOC_GROUP'', ''docApprStat'', ''DM_APPR.APPROVAL_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (393, ''ASSIGNED_TO'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.WHO_RESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (394, ''AUTHOR'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DOC_AUTHOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (395, ''BUSINESS_UNIT'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.BUSINESS_UNIT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (396, ''CHECKED_OUT_BY'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.CHECKEDOUT_BY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (397, ''CHECKED_OUT_LOC'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DOC_PATH'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (398, ''CONTRACT'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (399, ''DEPARTMENT_NUMBER'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DEPT_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (400, ''DOCUMENT_REVISION'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DOCUMENT_REVISION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (401, ''DM_CATEGORY_CODE'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DM_CATEGORY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (402, ''DM_NUMBER'', ''DOC_GROUP'', ''number'', ''DM_DOCUMENT.DMSN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (403, ''DM_TYPE'', ''DOC_GROUP'', ''dmType'', ''DM_DOCUMENT.DM_TYPE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (404, ''DOCUMENT'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.FILENAME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (405, ''DOC_USED_AS_TEMPLATES'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.IS_FILL_IN_TEMPLATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (406, ''FACTORY_CODE'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.FACTORY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (407, ''FRACAS_IDENTIFIER'', ''DOC_GROUP'', ''fracasid'', ''DM_DOCUMENT.FRACAS_IDENTIFIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (408, ''IDENTIFIER'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DOCUMENT_IDENTIFIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (409, ''KEYWORD'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT_TO_KEYWORD.KEYWORD'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (410, ''LOCATION_CODE'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (411, ''MODULE_CODE'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DOC_LINK_FROM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (412, ''OWNER'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.OWNER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (413, ''PARENT_DOC'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.PARENT_DOCUMENT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (414, ''PO_LINE_NUMBER'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.PO_LINE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (415, ''PO_NUMBER'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.PO_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (416, ''PRIORITY_RATING'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.PRIORITY_RATING'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (417, ''PRODUCT_GROUP'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.PRODUCT_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (418, ''PROGRAM_CODE'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.PROGRAM_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (419, ''PROJECT'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (420, ''REFERENCE_DOCUMENT'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DM_REFERENCE_DOC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (421, ''RELEASE_NUM'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.RELEASE_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (422, ''RESP_FOR_APPROVAL'', ''DOC_GROUP'', ''text'', ''DM_APPR.PRESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (423, ''SEQUENCE_NUMBER'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DOC_LINK_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (424, ''STATUS'', ''DOC_GROUP'', ''dmStatus'', ''DM_DOCUMENT.DM_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (425, ''TRANSACTED_BY'', ''DOC_GROUP'', ''text'', ''DM_APPR.APPROVED_BY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (426, ''TITLE'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.DOC_TITLE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (427, ''DATE_CHECKED_OUT'', ''DATE_GROUP'', ''date'', ''DM_DOCUMENT.DATE_CHECKEDOUT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (428, ''DATE_CREATED'', ''DATE_GROUP'', ''date'', ''DM_DOCUMENT.DATE_CREATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (429, ''DATE_PERIODIC_REVIEW_DUE'', ''DATE_GROUP'', ''date'', ''DM_DOCUMENT.DOC_REVIEW_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (430, ''DATE_RELEASED'', ''DATE_GROUP'', ''date'', ''DM_DOCUMENT.DATE_RELEASED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (431, ''TRANSACT_COMPLETE'', ''DATE_GROUP'', ''date'', ''DM_APPR.DATETIME_APPR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (432, ''CUSTOMER'', ''RELATIONS_GROUP'', ''text'', ''G_CUSTOMER.CUSTOMER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (433, ''PART_NUMBER'', ''RELATIONS_GROUP'', ''text'', ''G_DM_ITEM_MASTER_REL.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (434, ''SITE_CODE'', ''RELATIONS_GROUP'', ''text'', ''G_DM_VENDOR_REL.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (435, ''SUPPLIER'', ''RELATIONS_GROUP'', ''text'', ''G_DM_VENDOR_REL.SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (436, ''APPLIES_TO_FRACAS'', ''CH_INFO_GROUP'', ''trueOnly'', ''SHAND_APP_TO_FRACAS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (437, ''AUTHOR'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CH_AUTHOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (438, ''CH_IDENT'', ''CH_INFO_GROUP'', ''chIdent'', ''SHAND_CH_IDENT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (439, ''CH_NUMBER'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CHNUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (440, ''CH_STATUS'', ''CH_INFO_GROUP'', ''chStatus'', ''CH_IDENTIFICATION.CH_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (441, ''CH_TYPE'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CH_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (442, ''COMPLAINT_QUANTITY'', ''CH_INFO_GROUP'', ''number'', ''CH_IDENTIFICATION.CH_QTY_CH'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (443, ''CONTACT'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CUSTOMER_CONTACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (444, ''CUSTOMER'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CUSTOMER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (445, ''CUSTOMER_ADDRESS'', ''CH_INFO_GROUP'', ''text'', ''SHAND_CUSTOMER_ADDRESS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (446, ''CUSTOMER_CITY'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CUSTOMER_CITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (447, ''CUSTOMER_NAME'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CUSTOMER_NAME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (448, ''CUSTOMER_STATE'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CUSTOMER_STATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (449, ''CUSTOMER_TYPE'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CUSTOMER_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (450, ''CUSTOMER_ZIP_CODE'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CUSTOMER_ZIP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (451, ''DATE_AWARE'', ''CH_INFO_GROUP'', ''date'', ''CH_IDENTIFICATION.CH_DATE_AWARE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (452, ''DATE_CLOSED'', ''CH_INFO_GROUP'', ''date'', ''CH_IDENTIFICATION.PROCESS_DATE_WCL'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (453, ''DATE_CREATED'', ''CH_INFO_GROUP'', ''date'', ''CH_IDENTIFICATION.CH_DATE_CREAT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (454, ''FRACAS_IDENTIFIER'', ''CH_INFO_GROUP'', ''fracasid'', ''CH_IDENTIFICATION.FRACAS_IDENTIFIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (455, ''INSTITUTION'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.INSTITUTION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (456, ''REPORTED_BY_ZIP_CODE'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.REPORTED_BY_ZIP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (457, ''REPORTED_BY_ADDRESS'', ''CH_INFO_GROUP'', ''text'', ''SHAND_REPORTBY_ADDRESS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (458, ''REPORTED_BY_CITY'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.REPORTED_BY_CITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (459, ''REPORTED_BY_NAME'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.REPORTED_BY_NAME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (460, ''REPORTED_BY_STATE'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.REPORTED_BY_STATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (461, ''SOURCE_CODE'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.SOURCE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (462, ''SUMMARY'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CH_SUMMARY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (463, ''CONTRACT'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT_STD.CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (464, ''CUSTOMER_QAR_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT_STD.CUSTOMER_QAR_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (465, ''DATE_OF_ACTUAL_RETURN'', ''PROD_GROUP'', ''date'', ''CH_PRODUCT.DATE_ACTUAL_RETURN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (466, ''DATE_OF_EXPECTED_RETURN'', ''PROD_GROUP'', ''date'', ''CH_PRODUCT.DATE_EXPECT_RETURN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (467, ''DEVICE_TYPE'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.DEVICE_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (468, ''INVOICE_DOCUMENT_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT_STD.INVOICE_DOC_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (469, ''LOCATION_CODE'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.LOCATE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (470, ''LOT_CODE'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.LOT_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (471, ''MANUFACTURER_PART_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.MFG_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (472, ''MANUFACTURING_SITE'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.MANUFACTURE_SITE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (473, ''MODEL_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.PRODUCT_MODEL_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (474, ''OTHER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.OTHER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (475, ''PART_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (476, ''PROD_TO_RETURN'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.TO_BE_RETURNED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (477, ''PROJECT'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT_STD.PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (478, ''QTY_SHIPPED'', ''PROD_GROUP'', ''number'', ''CH_PRODUCT_STD.QUANTITY_SHIPPED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (479, ''RMA_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT_STD.RETURN_AUTH_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (480, ''SALES_ORDER_LINE_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT_STD.ORG_SALES_LINE_ITEM_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (481, ''SALES_ORDER_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT_STD.ORG_SALES_ORDER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (482, ''SUPPLIER_PART_NUMBER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.SUPPLIER_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (483, ''VALUE'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT_STD.VALUE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (484, ''WORK_ORDER'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (485, ''WORK_SUPERVISOR'', ''PROD_GROUP'', ''text'', ''CH_PRODUCT.WORK_SUPERVISOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (486, ''COMPLAINT_CODE'', ''COMPLAINT_GROUP'', ''text'', ''CH_COMPLAINT.COMPLAINT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (487, ''DATE_WARRANTY_EXPIRES'', ''COMPLAINT_GROUP'', ''date'', ''CH_COMPLAINT_STD.DATE_WARRANTY_EXP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (488, ''DATE_OF_INCIDENT'', ''COMPLAINT_GROUP'', ''date'', ''CH_COMPLAINT.DATE_OF_INCIDENT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (489, ''DATE_SHIPPED'', ''COMPLAINT_GROUP'', ''date'', ''CH_COMPLAINT_STD.DATE_SHIPPED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (490, ''DEVICE_SITE_LOC'', ''COMPLAINT_GROUP'', ''text'', ''CH_COMPLAINT.DEVICE_SITE_LOC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (491, ''ENV_CODE'', ''COMPLAINT_GROUP'', ''text'', ''CH_COMPLAINT.ENVIRONMENT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (492, ''EVENT_LOCATION'', ''COMPLAINT_GROUP'', ''text'', ''CH_COMPLAINT.EVENT_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (493, ''PRODUCT_GROUP'', ''COMPLAINT_GROUP'', ''text'', ''CH_COMPLAINT_STD.PRODUCT_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (494, ''PRODUCT_SUB_GROUP'', ''COMPLAINT_GROUP'', ''text'', ''CH_COMPLAINT_STD.PRODUCT_SUB_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (495, ''PROGRAM_CODE'', ''COMPLAINT_GROUP'', ''text'', ''CH_COMPLAINT_STD.PROGRAM_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (496, ''CA_NUMBER'', ''EVAL_GROUP'', ''text'', ''CORRECT.CANUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (497, ''CA_STATUS'', ''EVAL_GROUP'', ''text'', ''CORRECT.CA_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (498, ''COMPLAINT_CODE'', ''EVAL_GROUP'', ''text'', ''CH_EVALUATION.COMPLAINT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (499, ''COST_WORK_TYPE'', ''EVAL_GROUP'', ''text'', ''CH_EVALUATION_STD.COST_WORK_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (500, ''DEFECT_CODE'', ''EVAL_GROUP'', ''text'', ''CH_EVALUATION.DEFECT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (501, ''NCNUMBER'', ''EVAL_GROUP'', ''text'', ''CH_EVALUATION.NCSN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (502, ''NC_STATUS'', ''EVAL_GROUP'', ''text'', ''NONCONFORM.NC_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (503, ''REPLACE_SALES_ORD_NUM'', ''EVAL_GROUP'', ''text'', ''CH_EVALUATION.RPL_SALES_ORDER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (504, ''RMA_NUMBER'', ''EVAL_GROUP'', ''text'', ''CH_EVALUATION.RETURN_AUTH_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (505, ''CAUSE_CODE'', ''CCA_GROUP'', ''text'', ''CH_CCA.CAUSE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (506, ''CORRECTIVE_ACTION_CODE'', ''CCA_GROUP'', ''text'', ''CH_CCA.CORRECT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (507, ''APPROVAL_STATUS'', ''APPR_GROUP'', ''text'', ''CH_APPR.APPROVAL_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (508, ''TRANSACTED_BY'', ''APPR_GROUP'', ''text'', ''CH_APPR.APPROVEDBY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (509, ''TRANSACTED_DATE'', ''APPR_GROUP'', ''date'', ''CH_APPR.DATETIME_APPR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (510, ''CUSTOMER_NOTIFIED'', ''CLOSURE_GROUP'', ''trueFalse'', ''CH_CLOSURE.CUSTOMER_NOTIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (511, ''SHIP_DATE'', ''CLOSURE_GROUP'', ''date'', ''CH_CLOSURE.SHIP_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (512, ''TRACKING_NUMBER'', ''CLOSURE_GROUP'', ''text'', ''CH_CLOSURE.TRACKING_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (513, ''COMMODITY_CODE'', ''IP_GROUP'', ''text'', ''IP_RECORD.COMM_REF_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (514, ''DATE_INSP_STARTED'', ''IP_GROUP'', ''date'', ''IP_RECORD.DATE_INSP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (515, ''DRAWING_NUMBER'', ''IP_GROUP'', ''text'', ''IP_RECORD.DRAWING_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (516, ''FACTORY_CODE'', ''IP_GROUP'', ''text'', ''IP_RECORD.FACTORY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (517, ''INSPQTY'', ''IP_GROUP'', ''number'', ''IP_RECORD.LOT_QTY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (518, ''INSPECTION_TYPE'', ''IP_GROUP'', ''ipType'', ''IP_RECORD.IPTYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (519, ''MFG_PART_NUMBER'', ''IP_GROUP'', ''text'', ''IP_RECORD.MFG_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (520, ''OPERATION_CODE'', ''IP_GROUP'', ''text'', ''IP_RECORD.OPERATION_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (521, ''PART_CRITICALITY_CODE'', ''IP_GROUP'', ''text'', ''IP_RECORD.PART_CRITICALITY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (522, ''PART_FAMILY'', ''IP_GROUP'', ''text'', ''G_ITEM_MASTER.PART_FAMILY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (523, ''PART_GROUP'', ''IP_GROUP'', ''text'', ''IP_RECORD.PART_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (524, ''PART_NUMBER'', ''IP_GROUP'', ''text'', ''IP_RECORD.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (525, ''PART_REVISION'', ''IP_GROUP'', ''text'', ''IP_RECORD.PART_REVISION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (526, ''PART_PLANNER'', ''IP_GROUP'', ''text'', ''IP_RECORD.PART_PLANNER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (527, ''PRODUCT_GROUP'', ''IP_GROUP'', ''text'', ''IP_RECORD.PRODUCT_GROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (528, ''PRODUCT_SUB_GROUP'', ''IP_GROUP'', ''text'', ''IP_RECORD.PRODUCT_SUBGROUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (529, ''REVISED_BY'', ''IP_GROUP'', ''text'', ''IP_RECORD.WHO_MODIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (530, ''SALES_ORDER_LINE_NUMBER'', ''IP_GROUP'', ''text'', ''IP_RECORD.SALES_ORDER_LINE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (531, ''SALES_ORDER_NUMBER'', ''IP_GROUP'', ''text'', ''IP_RECORD.SALES_ORDER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (532, ''SEQUENCE_NUMBER'', ''IP_GROUP'', ''number'', ''IP_RECORD.IPSN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (533, ''SERIAL_NUMBER'', ''IP_GROUP'', ''text'', ''IP_TRANSACT.SERIAL_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (534, ''STARTED_BY'', ''IP_GROUP'', ''text'', ''IP_RECORD.STARTED_BY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (535, ''STEP_ORDER'', ''IP_GROUP'', ''number'', ''IP_RECORD.STEP_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (536, ''SUPPLIER_PART_NUMBER'', ''IP_GROUP'', ''text'', ''IP_RECORD.SUPPLIER_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (537, ''WORK_ORDER'', ''IP_GROUP'', ''text'', ''IP_RECORD.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (538, ''CRITERIA_CODE'', ''CRITERIA_CODE_GROUP'', ''text'', ''IP_RESULT.CRIT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (539, ''CRITERIA_STATUS'', ''CRITERIA_CODE_GROUP'', ''text'', ''IP_RESULT.OPERATION_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (540, ''DEFECT_CODE'', ''CRITERIA_CODE_GROUP'', ''text'', ''IP_RESULT.DEFECT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (541, ''WORK_CENTER'', ''IP_GROUP'', ''text'', ''IP_RECORD.WORK_CENTER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (542, ''ASSET_NUMBER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.TOOL_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (543, ''DESCRIPTION'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.TOOL_NUM_DESC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (544, ''STOCK_ROOM_LOCATION'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (545, ''PRIMARY_STOCK_ROOM_CONTACT'', ''GT_MASTER_GROUP'', ''text'', ''GT_LOCATION.PRIMARY_GT_LOCATION_CONTACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (546, ''SECONDARY_STOCK_ROOM_CONTACT'', ''GT_MASTER_GROUP'', ''text'', ''GT_LOCATION.SECONDARY_GT_LOCATION_CONTACT '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (547, ''ALTER_STOCK_ROOM_CONTACT'', ''GT_MASTER_GROUP'', ''text'', ''GT_LOCATION.ALTERNATE_GT_LOCATION_CONTACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (548, ''CATEGORY_CODE'', ''GT_MASTER_GROUP'', ''gtCat'', ''GT_MASTER.CATEGORY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (549, ''MANUFACTURER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.MANUFACTURER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (550, ''MANUFACTURER_SERIAL_NUMBER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.MANUFACTURER_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (551, ''MODEL_NUMBER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.MODEL_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (552, ''FIXED_ASSET_NUMBER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.FIXED_ASSET_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (553, ''PO_NUMBER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.PO_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (554, ''ASSET_STATUS'', ''GT_MASTER_GROUP'', ''gtStatCode'', ''GT_MASTER.GT_STATUS_CODE '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (555, ''ASSET_CRITICALITY_CODE'', ''GT_MASTER_GROUP'', ''gtToolCrit'', ''GT_MASTER.TOOL_CRITICALITY_CODE '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (556, ''PRIORITY'', ''GT_MASTER_GROUP'', ''inspPriority'', ''GT_MASTER.PRIORITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (557, ''ASSET_CLASSIFICATION'', ''GT_MASTER_GROUP'', ''gtToolClass'', ''GT_MASTER.TOOL_CLASS '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (558, ''OWNING_CONTRACT'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.OWNING_CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (559, ''TEST_STATION_NUMBER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.TEST_STATION_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (560, ''OWNING_DEPARTMENT'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.OWNING_DEPARTMENT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (561, ''N_STOCK_NUMBER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.NATO_STOCKROOM_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (562, ''ASSET_FAMILY'', ''GT_MASTER_GROUP'', ''gtToolFam'', ''GT_MASTER.TOOL_FAMILY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (563, ''CUSTODIAN'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.CUSTODIAN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (564, ''DATE_OF_EXPECTED_RETURN'', ''GT_MASTER_GROUP'', ''date'', ''GT_MASTER.DUE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (565, ''CERTIFICATION_NUMBER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.CERTIFICATE_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (566, ''LOCATION_CODE'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.LOCATION_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (567, ''PRIMARY_LOCATION_CONTACT'', ''GT_MASTER_GROUP'', ''text'', ''G_LOCATION_CODES.PRIMARY_LOCATION_CONTACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (568, ''SECONDARY_LOCATION_CONTACT'', ''GT_MASTER_GROUP'', ''text'', ''G_LOCATION_CODES.SECONDARY_LOCATION_CONTACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (569, ''ALTER_LOCATION_CONTACT'', ''GT_MASTER_GROUP'', ''text'', ''G_LOCATION_CODES.ALTERNATE_LOCATION_CONTACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (570, ''DATE_NEXT_CALIBRATION_DUE'', ''GT_MASTER_GROUP'', ''date'', ''GT_MASTER.CAL_DUE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (571, ''DATE_LAST_CALIBRATED'', ''GT_MASTER_GROUP'', ''date'', ''GT_MASTER.LAST_CAL_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (572, ''PLACED_IN_SERVICE'', ''GT_MASTER_GROUP'', ''date'', ''GT_MASTER.DATE_SERVICE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (573, ''CALIBRATION_SUPPLIER'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.V_NUMBER '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (574, ''SKILL_LEVEL'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.SKILL_LEVEL'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (575, ''CALIBRATION_COST'', ''GT_MASTER_GROUP'', ''number'', ''GT_MASTER.CALIBRATION_COST'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (576, ''PASS_OR_FAIL'', ''GT_MASTER_GROUP'', ''pfPassFail'', ''GT_MASTER.PASS_FAIL'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (577, ''DATE_OF_INVENTORY'', ''INVENTORY_GROUP'', ''date'', ''GT_MASTER.INV_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (578, ''AUTHORIZING_DOCUMENT_NO'', ''INVENTORY_GROUP'', ''text'', ''GT_MASTER.INV_REF_DOC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (579, ''DATE_OF_AUTHORIZING_DOCUMENT'', ''INVENTORY_GROUP'', ''date'', ''GT_MASTER.INV_REF_DOC_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (580, ''ACCOUNT_DURING_LAST_INV'', ''INVENTORY_GROUP'', ''tfOnly'', ''GT_MASTER.INV_LAST_ACCOUNTED '')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (581, ''RECALCULATED_CALIBRATION_STATUS_DATE'', ''CALDUEDATE_GROUP'', ''date'', ''GT_MASTER.RECALC_CAL_STATUS_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (582, ''RECALCULATED_CALIBRATION_DUE_DATE_ON_OUT_TRANSACT'', ''CALDUEDATE_GROUP'', ''tfOnly'', ''GT_MASTER.RECALC_CAL_DUE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (583, ''SEQUENCE_NUMBER'', ''GT_PROCESS_GROUP'', ''number'', ''GT_CAL_RECORD.GTSN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (584, ''SUPPLIER'', ''GT_PROCESS_GROUP'', ''text'', ''GT_CAL_RECORD.V_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (585, ''SITE_CODE'', ''GT_PROCESS_GROUP'', ''text'', ''GT_CAL_RECORD.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (586, ''CALIBRATE_W_ADJUST'', ''GT_PROCESS_GROUP'', ''trueFalse'', ''GT_CAL_RECORD.CAL_ADJ_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (587, ''TEMPERATURE'', ''GT_PROCESS_GROUP'', ''number'', ''GT_CAL_RECORD.TEMPERATURE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (588, ''HUMIDITY'', ''GT_PROCESS_GROUP'', ''number'', ''GT_CAL_RECORD.HUMIDITY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (589, ''CRITERIA_CODE'', ''GT_PROCESS_GROUP'', ''text'', ''GT_CAL_RESULT.CRIT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (590, ''COURSE_ID'', ''COURSE_TEMP_GROUP'', ''text'', ''TM_COURSE_TEMPLATES.COURSE_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (591, ''SKILL_LEVEL'', ''COURSE_TEMP_GROUP'', ''text'', ''TM_COURSE_TEMPLATES.SKILL_LEVEL'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (592, ''COURSE_DURATION'', ''COURSE_TEMP_GROUP'', ''number'', ''TM_COURSE_TEMPLATES.COURSE_DURATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (593, ''DURATION_TYPE'', ''COURSE_TEMP_GROUP'', ''durationType'', ''TM_COURSE_TEMPLATES.COURSE_DURATION_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (594, ''TRAINING_METHOD'', ''COURSE_TEMP_GROUP'', ''trainMethod'', ''TM_COURSE_TEMPLATES.TRAINING_METHOD'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (595, ''ROOM_SETUP'', ''COURSE_TEMP_GROUP'', ''roomSetup'', ''TM_COURSE_TEMPLATES.ROOM_SETUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (596, ''TRAINING_LOCATION'', ''COURSE_TEMP_GROUP'', ''text'', ''TM_COURSE_TEMPLATES.TRAINING_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (597, ''INSTRUCTOR_ID'', ''COURSE_TEMP_GROUP'', ''text'', ''TM_COURSE_TEMPLATES.INSTRUCTOR_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (598, ''START_TIME'', ''COURSE_TEMP_GROUP'', ''text'', ''TM_COURSE_TEMPLATES.START_TIME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (599, ''END_TIME'', ''COURSE_TEMP_GROUP'', ''text'', ''TM_COURSE_TEMPLATES.END_TIME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (600, ''MIN_ATTENDEES'', ''COURSE_TEMP_GROUP'', ''number'', ''TM_COURSE_TEMPLATES.MIN_ATTENDEES'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (601, ''MAX_ATTENDEES'', ''COURSE_TEMP_GROUP'', ''number'', ''TM_COURSE_TEMPLATES.MAX_ATTENDEES'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (602, ''SURVEY_REQUIRED'', ''SURVEY_GROUP'', ''tfOnly'', ''TM_COURSE_TEMPLATES.SURVEY_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (603, ''FOLLOW_UP_SURVEY_REQ'', ''SURVEY_GROUP'', ''tfOnly'', ''TM_COURSE_TEMPLATES.FOLLOWUP_SURVEY_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (604, ''FOLLOWUP_FREQUENCY'', ''SURVEY_GROUP'', ''surveyFreq'', ''TM_COURSE_TEMPLATES.SURVEY_FREQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (605, ''COURSE_BUDGET'', ''COURSE_BUDGET_GROUP'', ''number'', ''TM_COURSE_TEMPLATES.COURSE_BUDGET'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (606, ''BUDGET_APPROVED'', ''COURSE_BUDGET_GROUP'', ''tfOnly'', ''TM_COURSE_TEMPLATES.BUDGET_APPROVED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (607, ''ACTUAL_COST'', ''COURSE_BUDGET_GROUP'', ''number'', ''TM_COURSE_TEMPLATES.ACTUAL_COST'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (608, ''TESTING_REQUIRED'', ''TEST_REQ_GROUP'', ''tfOnly'', ''TM_COURSE_TEMPLATES.TESTING_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (609, ''CERTIFICATE_REQUIRED'', ''TEST_REQ_GROUP'', ''tfOnly'', ''TM_COURSE_TEMPLATES.CERTIFICATE_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (610, ''GRADE_REQUIRED'', ''TEST_REQ_GROUP'', ''tfOnly'', ''TM_COURSE_TEMPLATES.GRADE_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (611, ''GRADE_PARAMETERS'', ''TEST_REQ_GROUP'', ''text'', ''TM_COURSE_TEMPLATES.GRADE_PARAMS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (612, ''REFRESHER_COURSE_ONLY'', ''TEST_REQ_GROUP'', ''tfOnly'', ''TM_COURSE_TEMPLATES.REFRESHER_COURSE_ONLY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (613, ''ALT_STOCK_ROOM_CONTACT'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT_ALT_STK_ROOM_CONT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (614, ''ASSET_NUMBER'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT.TOOL_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (615, ''ASSET_TYPE'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT.GTYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (616, ''CHECK_IN_STOCK_ROOM'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT.IN_STOCK_ROOM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (617, ''CHECK_IN_STOCK_ROOM_LOCATION'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT.IN_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (618, ''CHECK_OUT_STOCK_ROOM'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT.OUT_STOCK_ROOM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (619, ''CHECK_OUT_STOCK_ROOM_LOCATION'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT.OUT_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (621, ''DATE_CHECKED_IN'', ''ASSET_TRANS_GROUP'', ''date'', ''SHAND_GTAT.IN_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (622, ''DATE_CHECKED_OUT'', ''ASSET_TRANS_GROUP'', ''date'', ''SHAND_GTAT.OUT_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (623, ''INCLUDE_TRANSACTION'', ''ASSET_TRANS_GROUP'', ''includeTrans'', ''SHAND_GTAT_INCTRANS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (624, ''IN_EMP'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT.IN_EMPLOYEE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (625, ''MSDS_NUMBER'', ''ASSET_TRANS_GROUP'', ''text'', ''G_ITEM_MASTER.MSDS_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (626, ''OUT_EMP'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT.OUT_EMPLOYEE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (627, ''OUT_EMP_SUPERVISOR'', ''ASSET_TRANS_GROUP'', ''text'', ''ACBUMOUT.SUPERVISOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (628, ''PRIMARY_STOCK_ROOM_CONTACT'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT_PRI_STK_ROOM_CONT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (629, ''PROGRAM_CODE'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT_PROGRAM_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (630, ''SECONDARY_STOCK_ROOM_CONTACT'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT_SEC_STK_ROOM_CONT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (631, ''TRANSACTION_STATUS'', ''ASSET_TRANS_GROUP'', ''inOut'', ''SHAND_GTAT.TOOL_NUM_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (632, ''WORK_SHIFT'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT_WORK_SHIFT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (633, ''ALTER_LOCATION_CONTACT'', ''EMPLOYEE_CHECK_GROUP'', ''text'', ''SHAND_GTAT_ALT_LOC_CONT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (634, ''CONTRACT'', ''EMPLOYEE_CHECK_GROUP'', ''text'', ''SHAND_GTAT_CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (635, ''DATE_OF_EXPECTED_RETURN'', ''EMPLOYEE_CHECK_GROUP'', ''date'', ''SHAND_GTAT_DUE_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (636, ''FACTORY_CODE'', ''EMPLOYEE_CHECK_GROUP'', ''text'', ''SHAND_GTAT_FACTORY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (638, ''PRIMARY_LOCATION_CONTACT'', ''EMPLOYEE_CHECK_GROUP'', ''text'', ''SHAND_GTAT_PRI_LOC_CONT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (639, ''PROJECT'', ''EMPLOYEE_CHECK_GROUP'', ''text'', ''SHAND_GTAT_PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (640, ''SECONDARY_LOCATION_CONTACT'', ''EMPLOYEE_CHECK_GROUP'', ''text'', ''SHAND_GTAT_SEC_LOC_CONT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (641, ''WORK_CENTER'', ''EMPLOYEE_CHECK_GROUP'', ''text'', ''SHAND_GTAT_WORK_CENTER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (642, ''WORK_ORDER'', ''EMPLOYEE_CHECK_GROUP'', ''text'', ''SHAND_GTAT_WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (643, ''SUPPLIER'', ''SUPPLIER_CHECK_GROUP'', ''text'', ''SHAND_GTAT_SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (644, ''CONTRACT_AUTH_DOCUMENT'', ''TRANSFERS_GROUP'', ''text'', ''SHAND_GTAT_AUTH_DOC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (645, ''CUSTOMER'', ''TRANSFERS_GROUP'', ''text'', ''SHAND_GTAT_CUSTOMER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (646, ''DATE_CONTRACT_POSTED'', ''TRANSFERS_GROUP'', ''date'', ''SHAND_GTAT_CNTRCT_POSTED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (647, ''DATE_OF_AUTHORIZING_DOCUMENT'', ''TRANSFERS_GROUP'', ''text'', ''SHAND_GTAT_AUTH_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (648, ''OWNING_CONTRACT'', ''TRANSFERS_GROUP'', ''text'', ''SHAND_GTAT_OWNING_CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (649, ''RECEIVING_DOCUMENT'', ''TRANSFERS_GROUP'', ''text'', ''SHAND_GTAT_RECEIVING_DOCUMENT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (650, ''STOCK_ROOM'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT_STOCK_ROOM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (651, ''REQUESTING_EMPLOYEE'', ''ASSET_TRANS_GROUP'', ''text'', ''SHAND_GTAT_IO_EMP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (652, ''ASSIGNED_TO'', ''CH_INFO_GROUP'', ''text'', ''CH_IDENTIFICATION.CH_WHO_RESP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (653, ''LOGIN_ID'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL.LOGINID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (654, ''PERSONNEL_ID'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL.PERSONNEL_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (655, ''FIRST_NAME'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL.FIRSTNAME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (656, ''LAST_NAME'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL.LASTNAME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (657, ''DEPARTMENT_NUMBER'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL_BUM.DEPT_NUM'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (658, ''SUPERVISOR'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL_BUM.SUPERVISOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (659, ''DATE_HIRED'', ''TM_PERSONNEL_GROUP'', ''date'', ''TM_PERSONNEL.DATE_HIRED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (660, ''JOB_CODE'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL_BUM.JOB_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (661, ''PERSONNEL_CLASS'', ''TM_PERSONNEL_GROUP'', ''tmPersonnelClass'', ''TM_PERSONNEL.PERSONNEL_CLASS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (662, ''PERSONNEL_TYPE'', ''TM_PERSONNEL_GROUP'', ''tmPersonnelType'', ''TM_PERSONNEL.PERSONNEL_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (663, ''LOCATION_CODE'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL_BUM.LOCATION_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (664, ''WORK_SHIFT'', ''TM_PERSONNEL_GROUP'', ''tmWorkShift'', ''TM_PERSONNEL_BUM.WORK_SHIFT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (665, ''INSPECTION_STAMP'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL.INSP_STAMP_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (666, ''WORK_CENTER'', ''TM_PERSONNEL_GROUP'', ''text'', ''TM_PERSONNEL.WORK_CENTER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (667, ''INSTRUCTOR'', ''INSTRUCTOR_GROUP'', ''tfOnly'', ''TM_PERSONNEL_BUM.INSTRUCTOR'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (668, ''INSTRUCTOR_TYPE'', ''INSTRUCTOR_GROUP'', ''tmInstType'', ''TM_PERSONNEL_BUM.INSTRUCTOR_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (669, ''SUPPLIER'', ''INSTRUCTOR_GROUP'', ''text'', ''TM_PERSONNEL_BUM.SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (670, ''CLASS_ID'', ''TRAIN_CLASS_GROUP'', ''number'', ''TM_TRAINING_CLASS.TRAINING_CLASS_SN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (671, ''COURSE_ID'', ''TRAIN_CLASS_GROUP'', ''text'', ''TM_TRAINING_CLASS.COURSE_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (672, ''SKILL_LEVEL'', ''TRAIN_CLASS_GROUP'', ''text'', ''TM_TRAINING_CLASS.SKILL_LEVEL'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (673, ''DURATION_ONLY'', ''TRAIN_CLASS_GROUP'', ''number'', ''TM_TRAINING_CLASS.COURSE_DURATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (674, ''DURATION_TYPE'', ''TRAIN_CLASS_GROUP'', ''durationType'', ''TM_TRAINING_CLASS.COURSE_DURATION_TYPE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (675, ''TRAINING_METHOD'', ''TRAIN_CLASS_GROUP'', ''trainMethod'', ''TM_TRAINING_CLASS.TRAINING_METHOD'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (676, ''ROOM_SETUP'', ''TRAIN_CLASS_GROUP'', ''roomSetup'', ''TM_TRAINING_CLASS.ROOM_SETUP'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (677, ''TRAINING_LOCATION'', ''TRAIN_CLASS_GROUP'', ''text'', ''TM_TRAINING_CLASS.TRAINING_LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (678, ''INSTRUCTOR_ID'', ''TRAIN_CLASS_GROUP'', ''text'', ''TM_TRAINING_CLASS.INSTRUCTOR_ID'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (679, ''PLANNED_START_DATE'', ''TRAIN_CLASS_GROUP'', ''date'', ''TM_TRAINING_CLASS.PLANNED_START_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (680, ''PLANNED_END_DATE'', ''TRAIN_CLASS_GROUP'', ''date'', ''TM_TRAINING_CLASS.PLANNED_END_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (681, ''START_TIME'', ''TRAIN_CLASS_GROUP'', ''text'', ''TM_TRAINING_CLASS.START_TIME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (682, ''END_TIME'', ''TRAIN_CLASS_GROUP'', ''text'', ''TM_TRAINING_CLASS.END_TIME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (683, ''MIN_ATTENDEES'', ''TRAIN_CLASS_GROUP'', ''number'', ''TM_TRAINING_CLASS.MIN_ATTENDEES'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (684, ''MAX_ATTENDEES'', ''TRAIN_CLASS_GROUP'', ''number'', ''TM_TRAINING_CLASS.MAX_ATTENDEES'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (685, ''TESTING_REQUIRED'', ''TEST_REQ_GROUP'', ''tfOnly'', ''TM_TRAINING_CLASS.TESTING_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (686, ''CERTIFICATE_REQUIRED'', ''TEST_REQ_GROUP'', ''tfOnly'', ''TM_TRAINING_CLASS.CERTIFICATE_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (687, ''GRADE_REQUIRED'', ''TEST_REQ_GROUP'', ''tfOnly'', ''TM_TRAINING_CLASS.GRADE_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (688, ''GRADE_PARAMETERS'', ''TEST_REQ_GROUP'', ''text'', ''TM_TRAINING_CLASS.GRADE_PARAMS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (689, ''REFRESHER_COURSE_ONLY'', ''TEST_REQ_GROUP'', ''tfOnly'', ''TM_TRAINING_CLASS.REFRESHER_COURSE_ONLY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (690, ''DATE_SKILL_OBTAINED'', ''PERSONNEL_SKILL_GROUP'', ''date'', ''G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (691, ''DATE_SKILL_EXPIRES'', ''PERSONNEL_SKILL_GROUP'', ''date'', ''G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (692, ''SKILL_REQUIRED'', ''PERSONNEL_SKILL_GROUP'', ''tfOnly'', ''G_SKILLS_TO_EMP.SKILL_REQ'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (693, ''DESIGNATION_ACHIEVED'', ''PERSONNEL_SKILL_GROUP'', ''text'', ''G_SKILLS_TO_EMP.DESIGNATION_ACHIEVED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (694, ''DOCUMENT_ACHIEVED'', ''PERSONNEL_SKILL_GROUP'', ''text'', ''G_SKILLS_TO_EMP.DOCUMENT_ACHIEVED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (695, ''APPLIES_TO_MODULE_OR_SCREEN'', ''PERSONNEL_SKILL_GROUP'', ''skillModule'', ''SHAND_PER_SKILL_APPLYMODULE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (696, ''SKILL_LEVEL'', ''PERSONNEL_SKILL_GROUP'', ''text'', ''G_SKILLS_TO_EMP.SKILL_LEVEL'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (697, ''UL_PART_NUMBER'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (698, ''UL_SERIAL_NUMBER'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_SERIAL_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (699, ''WORK_ORDER'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (700, ''LOT_CODE'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_LOT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (701, ''OPERATION_CODE'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_OPERATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (702, ''CONFIGURATION_COMPLETE'', ''UPPER_LEVEL_GROUP'', ''tfOnly'', ''SN_UPPER_LEVEL.IS_CONFIG_COMPLETE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (703, ''DEVICE_APPROVED'', ''UPPER_LEVEL_GROUP'', ''tfOnly'', ''SN_UPPER_LEVEL.DEVICE_APPROVED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (704, ''REVISED_BY'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.WHO_MODIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (705, ''DATE_REVISED'', ''UPPER_LEVEL_GROUP'', ''date'', ''SN_UPPER_LEVEL.DATE_MODIFIED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (706, ''CUSTOMER_SERIAL_NUMBER'', ''UPPER_LEVEL_GROUP'', ''text'', ''G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (707, ''PART_REVISION'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_PART_REV'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (708, ''PLANNER'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_PART_PLANNER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (709, ''RECEIVER_NUMBER'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_RECEIVER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (710, ''PROJECT'', ''UPPER_LEVEL_GROUP'', ''text'', ''G_SERIAL_ASSIGN.PROJECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (711, ''CONTRACT'', ''UPPER_LEVEL_GROUP'', ''text'', ''G_SERIAL_ASSIGN.CONTRACT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (712, ''CUSTOMER'', ''UPPER_LEVEL_GROUP'', ''text'', ''G_SERIAL_ASSIGN.CUSTOMER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (713, ''HEAT_CODE'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_HEAT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (714, ''DATE_CODE'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_DATE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (715, ''TRACE_CODE'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.UL_TRACE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (716, ''PART_CRITICALITY_CODE'', ''UPPER_LEVEL_GROUP'', ''text'', ''G_ITEM_MASTER.PART_CRITICALITY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (717, ''DRAWING_NUMBER'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.DRAWING_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (718, ''DRAWING_REVISION'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.DRAWING_REV'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (719, ''SYSTEM_VERSION'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.SYSTEM_VERSION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (720, ''SYSTEM_REVISION'', ''UPPER_LEVEL_GROUP'', ''text'', ''SN_UPPER_LEVEL.SYSTEM_REVISION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (721, ''EXTERNALLY_MANAGED'', ''UPPER_LEVEL_GROUP'', ''tfOnly'', ''G_ITEM_MASTER.EXTERNALLY_MANAGED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (722, ''CONF_EFFECTIVE_DATE'', ''UPPER_LEVEL_GROUP'', ''date'', ''SN_UPPER_LEVEL.CONFIG_EFF_DATE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (723, ''CONFIGURATION_REVISION'', ''UPPER_LEVEL_GROUP'', ''number'', ''SN_UPPER_LEVEL.UL_REV'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (724, ''RECORD_STATUS'', ''UPPER_LEVEL_GROUP'', ''activeInactive'', ''SN_UPPER_LEVEL.R_STATUS'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (725, ''LL_PART_NUMBER'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.LL_PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (726, ''LL_SERIAL_NUMBER'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.LL_SERIAL_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (727, ''WORK_ORDER'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (728, ''RECEIVER_NUMBER'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.RECEIVER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (729, ''LOT_CODE'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.LOT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (730, ''SUPPLIER'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (731, ''STEP_ORDER'', ''LOWER_LEVEL_GROUP'', ''number'', ''SN_LOWER_LEVEL.STEP_ORDER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (732, ''BUILD_REVISION'', ''LOWER_LEVEL_GROUP'', ''number'', ''SN_LOWER_LEVEL.COMPONENT_REV'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (733, ''PART_REVISION'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.LL_PART_REVISION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (734, ''PLANNER'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.LL_PART_PLANNER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (735, ''HEAT_CODE'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.HEAT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (736, ''DATE_CODE'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.DATE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (737, ''TRACE_CODE'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.TRACE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (738, ''PART_CRITICALITY_CODE'', ''LOWER_LEVEL_GROUP'', ''text'', ''G_ITEM_MASTER2.PART_CRITICALITY_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (739, ''DRAWING_NUMBER'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.DRAWING_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (740, ''DRAWING_REVISION'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.DRAWING_REV'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (741, ''SOFTWARE_NAME'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.SOFTWARE_CSC_NAME'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (742, ''SOFTWARE_VERSION'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.SOFTWARE_VERSION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (743, ''EXTERNALLY_MANAGED'', ''LOWER_LEVEL_GROUP'', ''tfOnly'', ''G_ITEM_MASTER2.EXTERNALLY_MANAGED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (744, ''CONFIRMED'', ''LOWER_LEVEL_GROUP'', ''tfOnly'', ''SN_LOWER_LEVEL.QA_CONFIRMED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (745, ''BUILD_COMMENT'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.BUILD_COMMENT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (746, ''PHANTOM_NEXT_ASSEMBLY'', ''LOWER_LEVEL_GROUP'', ''text'', ''SN_LOWER_LEVEL.PHANTOM_NEXT_ASSEMBLY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (747,''LOT_CODE'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.LOT_CODE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (748,''ITEM_NUMBER'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.INVENTORY_ITEM_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (749,''SUPPLIER'',''TCM_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (750,''PO_NUMBER'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.PO_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (751,''CONTAINER'',''TCM_INFO_GROUP'',''number'',''TCM_INVENTORY.CONTAINER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (752,''INVENTORY_STATUS'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.INVENTORY_STATUS'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (753,''STORAGE_LOCATION'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.ASSET_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (754,''PO_LINE_NUMBER'',''TCM_INFO_GROUP'',''number'',''RI_PO_LINE_ITEM.PO_LINE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (755,''SITE_CODE'',''TCM_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (756,''DATE_OF_INVENTORY'',''TCM_INFO_GROUP'',''date'',''TCM_INVENTORY.DATE_OF_INVENTORY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (757,''RECEIVED_BY'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.RECEIVED_BY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (758,''PART_NUMBER'',''TCM_INFO_GROUP'',''text'',''G_ITEM_MASTER.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (759,''RECEIVER_NUMBER'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.RECEIVER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (760,''INSPECTED_BY'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.INSPECTED_BY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (761,''CERTIFICATE_NUMBER'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.CERTIFICATE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (762,''PRE_RELEASE_NUMBER'',''TCM_INFO_GROUP'',''text'',''TCM_INVENTORY.PRE_RELEASE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (763,''SHELF_LIFE_EXPIRATION_DATE'',''TCM_INFO_GROUP'',''date'',''TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (764,''REMAINING_ROOM_MINUTES'',''TCM_INFO_GROUP'',''number'',''TCM_INVENTORY.REMAINING_ROOM_MINUTES'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (765,''ITEM_NUMBER'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.INVENTORY_ITEM_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (766,''LOT_CODE'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.LOT_CODE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (767,''CONTAINER'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.CONTAINER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (768,''INVENTORY_STATUS'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.INVENTORY_STATUS'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (769,''STORAGE_LOCATION'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.TOOL_NUM'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (770,''PO_NUMBER'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.PO_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (771,''PO_LINE_NUMBER'',''TCM_VIEW_TRANS_INFO_GROUP'',''number'',''TCM_TRANSACTION.PO_LINE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (772,''SUPPLIER'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (773,''SITE_CODE'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (774,''DATE_OF_INVENTORY'',''TCM_VIEW_TRANS_INFO_GROUP'',''date'',''TCM_TRANSACTION.DATE_OF_INVENTORY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (775,''DATE_REVISED'',''TCM_VIEW_TRANS_INFO_GROUP'',''date'',''TCM_TRANSACTION.DATE_REVISED'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (776,''RECEIVED_BY'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.RECEIVED_BY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (777,''PART_NUMBER'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (778,''SHELF_LIFE_EXPIRATION_DATE'',''TCM_VIEW_TRANS_INFO_GROUP'',''date'',''TCM_TRANSACTION.SHELF_LIFE_EXPIRATION_DATE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (779,''REMAINING_ROOM_MINUTES'',''TCM_VIEW_TRANS_INFO_GROUP'',''number'',''TCM_TRANSACTION.REMAINING_ROOM_MINUTES'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (780,''RECEIVER_NUMBER'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.RECEIVER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (781,''INSPECTED_BY'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.INSPECTED_BY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (782,''CERTIFICATE_NUMBER'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.CERTIFICATE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (783,''PRE_RELEASE_NUMBER'',''TCM_VIEW_TRANS_INFO_GROUP'',''text'',''TCM_TRANSACTION.PRE_RELEASE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (784,''LOT_CODE'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (785,''LOT_CODE'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.LOT_CODE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (786,''CONTAINER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.CONTAINER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (787,''INVENTORY_STATUS'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.INVENTORY_STATUS'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (788,''ALLOCATION_STATUS'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''IM_MATERIAL_ALLOCATION.ALLOCATION_STATUS'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (789,''WORK_ORDER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''IM_MATERIAL_ALLOCATION.WORK_ORDER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (790,''PART_NUMBER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (791,''PO_NUMBER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.PO_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (792,''PO_LINE_NUMBER'',''IM_VIEW_ALLOC_INFO_GROUP'',''number'',''TCM_INVENTORY.PO_LINE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (793,''SUPPLIER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.SUPPLIER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (794,''SITE_CODE'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.SITE_CODE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (795,''DATE_OF_INVENTORY'',''IM_VIEW_ALLOC_INFO_GROUP'',''date'',''TCM_INVENTORY.DATE_OF_INVENTORY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (796,''DATE_REVISED'',''IM_VIEW_ALLOC_INFO_GROUP'',''date'',''TCM_INVENTORY.DATE_REVISED'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (797,''REVISED_BY'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.REVISED_BY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (798,''PART_NUMBER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''RI_PO_LINE_ITEM.PART_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (799,''SHELF_LIFE_EXPIRATION_DATE'',''IM_VIEW_ALLOC_INFO_GROUP'',''date'',''TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (800,''REMAINING_ROOM_MINUTES'',''IM_VIEW_ALLOC_INFO_GROUP'',''number'',''TCM_INVENTORY.REMAINING_ROOM_MINUTES'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (801,''RECEIVER_NUMBER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.RECEIVER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (802,''INSPECTED_BY'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.INSPECTED_BY'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (803,''CERTIFICATE_NUMBER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.CERTIFICATE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) values (804,''PRE_RELEASE_NUMBER'',''IM_VIEW_ALLOC_INFO_GROUP'',''text'',''TCM_INVENTORY.PRE_RELEASE_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (805, ''SUPPLIER'', ''IP_GROUP'', ''text'', ''IP_RECORD.SUPPLIER'')';
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/		
Exit;