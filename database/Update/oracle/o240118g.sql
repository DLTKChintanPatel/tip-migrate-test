/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/18/2024
   versions: 10.18
   issue: 2059249
   desc:  script to add indexes
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  duplicate_keys_found EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);
BEGIN
  filename := 'o240118g';
  res := update_begin_step(filename, '10.18');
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

		--- 1. AC_EXPORT_LICENSE
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_PK ON AC_EXPORT_LICENSE (AC_EXPORT_LICENSE_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_EXPORT_LICENSE table has multiple records for AC_EXPORT_LICENSE_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE001 ON AC_EXPORT_LICENSE (ELSN, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_EXPORT_LICENSE table has multiple records for ELSN, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_EXPORT_LICENSE002 ON AC_EXPORT_LICENSE (EXPORT_LICENSE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		--- 2. AC_EXPORT_LICENSE_AUDIT
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_AUDIT_PK ON AC_EXPORT_LICENSE_AUDIT (AC_EXPORT_LICENSE_AUDIT_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_EXPORT_LICENSE_AUDIT table has multiple records for AC_EXPORT_LICENSE_AUDIT_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_AUDIT001 ON AC_EXPORT_LICENSE_AUDIT (ELSN, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_EXPORT_LICENSE_AUDIT table has multiple records for ELSN, REVISION, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--- 3. AC_EXPORT_LICENSE_DETAIL
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_DETAIL001 ON AC_EXPORT_LICENSE_DETAIL (DETAIL_ELSN, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_EXPORT_LICENSE_DETAIL table has multiple records for DETAIL_ELSN, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_DETAIL_PK ON AC_EXPORT_LICENSE_DETAIL (AC_EXPORT_LICENSE_DETAIL_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_EXPORT_LICENSE_DETAIL table has multiple records for AC_EXPORT_LICENSE_DETAIL_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_EXPORT_LICENSE_DETAIL002 ON AC_EXPORT_LICENSE_DETAIL (ELSN, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_EXPORT_LICENSE_DETAIL003 ON AC_EXPORT_LICENSE_DETAIL (LOGINID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_EXPORT_LICENSE_DETAIL004 ON AC_EXPORT_LICENSE_DETAIL (PART_NUMBER)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_EXPORT_LICENSE_DETAIL005 ON AC_EXPORT_LICENSE_DETAIL (COUNTRY_CODE)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		--- 4. AC_EXPORT_LICENSE_DETAIL_AUDIT
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LIC_DETAIL_AUDIT_PK ON AC_EXPORT_LICENSE_DETAIL_AUDIT (AC_EXPORT_LIC_DETAIL_AUDIT_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_EXPORT_LICENSE_DETAIL_AUDIT table has multiple records for AC_EXPORT_LIC_DETAIL_AUDIT_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_DET_AUDIT001 ON AC_EXPORT_LICENSE_DETAIL_AUDIT (DETAIL_ELSN, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_EXPORT_LICENSE_DETAIL_AUDIT table has multiple records for DETAIL_ELSN, REVISION, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		---5. AC_GRP_TO_ATTACH
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_GRP_TO_ATTACH_PK ON AC_GRP_TO_ATTACH (AC_GRP_TO_ATTACH_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_GRP_TO_ATTACH table has multiple records for AC_GRP_TO_ATTACH_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_GRP_TO_ATTACH03 ON AC_GRP_TO_ATTACH (ATTACHMENT_GRP)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_GRP_TO_ATTACH02 ON AC_GRP_TO_ATTACH (AT_SN, AT_REV, ATTACHMENT_GRP)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_GRP_TO_ATTACH01 ON AC_GRP_TO_ATTACH (AT_SN, ATTACHMENT_GRP, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_GRP_TO_ATTACH table has multiple records for AT_SN, ATTACHMENT_GRP, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--- 6. AC_ID_COUNTRY_CODE_REL

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_ID_COUNTRY_CODE_REL_PK ON AC_ID_COUNTRY_CODE_REL (AC_ID_COUNTRY_CODE_REL_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_ID_COUNTRY_CODE_REL table has multiple records for AC_ID_COUNTRY_CODE_REL_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_ID_COUNTRY_CODE_REL01 ON AC_ID_COUNTRY_CODE_REL (LOGINID, COUNTRY_CODE)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_ID_COUNTRY_CODE_REL table has multiple records for LOGINID, COUNTRY_CODE combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--7. AC_ID_COUNTRY_CODE_REL_AUDIT
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_ID_CNTRY_CODE_REL_AUDIT_PK ON AC_ID_COUNTRY_CODE_REL_AUDIT (AC_ID_CNTRY_CODE_REL_AUDIT_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_ID_COUNTRY_CODE_REL_AUDIT table has multiple records for AC_ID_CNTRY_CODE_REL_AUDIT_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_ID_COUNTRY_CODE_REL_AUDIT01 ON AC_ID_COUNTRY_CODE_REL_AUDIT (LOGINID, COUNTRY_CODE)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		---8. AC_PERSONNEL_TITLE
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_PERSONNEL_TITLE_PK ON AC_PERSONNEL_TITLE (AC_PERSONNEL_TITLE_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_PERSONNEL_TITLE table has multiple records for AC_PERSONNEL_TITLE_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_PERSONNEL_TITLE1 ON AC_PERSONNEL_TITLE (PERSONNEL_TITLE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AC_PERSONNEL_TITLE table has multiple records for PERSONNEL_TITLE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--9. AM_COMM_TO_CRIT
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX AM_COMM_TO_CRIT002 ON AM_COMM_TO_CRIT (BUSINESS_UNIT, R_STATUS)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

        --11. CONDITIONAL_FORMAT

        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CONDITIONAL_FORMAT_ID_01 ON CONDITIONAL_FORMAT (CONDITIONAL_FORMAT_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. CONDITIONAL_FORMAT table has multiple records for CONDITIONAL_FORMAT_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;


        --15. IP_COMM_CRIT_HIST
	    BEGIN
		    Execute IMMEDIATE 'DROP INDEX IPCOMMCRITHIST001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX IP_COMM_CRIT_HIST001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX IP_COMM_CRIT_HIST002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX IP_COMM_CRIT_HIST003';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

        BEGIN
            Execute IMMEDIATE 'CREATE  INDEX IP_COMM_CRIT_HIST001 ON IP_COMM_CRIT_HIST ( BUSINESS_UNIT, CRIT_CODE, CRIT_STATUS )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;
		
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST ( BUSINESS_UNIT, CRIT_CODE, CRIT_REV )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

        BEGIN
            Execute IMMEDIATE 'CREATE  INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST ( CRIT_CODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		--NC_TYPE_EXT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX NC_TYPE_EXT001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX NC_TYPE_EXT001 ON NC_TYPE_EXT ( BUSINESS_UNIT, TYPE_CODE )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. NC_TYPE_EXT table has multiple records for BUSINESS_UNIT, TYPE_CODE combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--RI_SUB_TIER_ASSOCIATION
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX RI_SUB_TIER_ASSOCIATION';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX RI_SUB_TIER_ASSOCIATION ON RI_SUB_TIER_ASSOCIATION ( RI_RECORD_PK, BUSINESS_UNIT, SUB_TIER_SUPPLIER_NAME, SUB_TIER_SUPPLIER_NUMBER )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. RI_SUB_TIER_ASSOCIATION table has multiple records for RI_RECORD_PK, BUSINESS_UNIT, SUB_TIER_SUPPLIER_NAME, SUB_TIER_SUPPLIER_NUMBER combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--SN_LOG_EVENT_SUMMARY
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX SN_LOG_EVENT_SUMMARY001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX SN_LOG_EVENT_SUMMARY001 ON SN_LOG_EVENT_SUMMARY ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. SN_LOG_EVENT_SUMMARY table has multiple records for PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--SN_LOG_EVENT_SUMMARY_HIST
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX SN_LOG_EVENT_SUMMARY_HIST001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX SN_LOG_EVENT_SUMMARY_HIST001 ON SN_LOG_EVENT_SUMMARY_HIST ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, REVISION )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. SN_LOG_EVENT_SUMMARY_HIST table has multiple records for PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, REVISION combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--SR_ATTACHMENTS
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX SR_ATTACHMENTS002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE INDEX SR_ATTACHMENTS002 ON SR_ATTACHMENTS ( ATTACHMENT_GRP )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;
		
		
		--AM_COMM_TO_CRIT_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST ( BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AM_COMM_TO_CRIT_HIST table has multiple records for BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--AM_OBJ_COMMENTS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS ( BUSINESS_UNIT, R_STATUS )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AM_OBJ_COMMENTS table has multiple records for BUSINESS_UNIT, R_STATUS combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--AM_TYPE_EXT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX AM_TYPE_PK_PRIMARY';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AM_TYPE_EXT_PK ON AM_TYPE_EXT ( AM_TYPE_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. AM_TYPE_EXT table has multiple records for AM_TYPE_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--CA_SUPREC_POP_HEADER
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CA_SUPREC_POP_HEADER1 ON CA_SUPREC_POP_HEADER ( CASN, CA_LETTER, REVISION, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. CA_SUPREC_POP_HEADER table has multiple records for CASN, CA_LETTER, REVISION, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--DATA_SEGMENT_SUP_OVERRIDE
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX DATA_SEGMENT_SUP_OVERRIDE_PK ON DATA_SEGMENT_SUP_OVERRIDE ( DATA_SEGMENT_SUP_OVERRIDE_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. DATA_SEGMENT_SUP_OVERRIDE table has multiple records for DATA_SEGMENT_SUP_OVERRIDE_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		
	    --G_SN_TRANSACTIONS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_SN_TRANSACTIONS_PK ON G_SN_TRANSACTIONS ( G_SN_TRANSACTIONS_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_SN_TRANSACTIONS table has multiple records for G_SN_TRANSACTIONS_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		
		--LABEL_CHECK_OUT_TOOL_NUM
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_CHECK_OUT_TOOL_NUM_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_CHECK_OUT_TOOL_NUM_ID ON LABEL_CHECK_OUT_TOOL_NUM (LABEL_CHECK_OUT_TOOL_NUM_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. LABEL_CHECK_OUT_TOOL_NUM table has multiple records for LABEL_CHECK_OUT_TOOL_NUM_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--LABEL_GT_CAL
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_GT_CAL_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_GT_CAL_ID ON LABEL_GT_CAL (LABEL_GT_CAL_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. LABEL_GT_CAL table has multiple records for LABEL_GT_CAL_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--LABEL_IP_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_IP_INSP_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_IP_INSP_ID ON LABEL_IP_INSP (LABEL_IP_INSP_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. LABEL_IP_INSP table has multiple records for LABEL_IP_INSP_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--LABEL_NC_DFCT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_NC_DFCT_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_NC_DFCT_ID ON LABEL_NC_DFCT (LABEL_NC_DFCT_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. LABEL_NC_DFCT table has multiple records for LABEL_NC_DFCT_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--LABEL_RI_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_RI_INSP_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_RI_INSP_ID ON LABEL_RI_INSP (LABEL_RI_INSP_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. LABEL_RI_INSP table has multiple records for LABEL_RI_INSP_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--LABEL_SERIAL_ASSIGN
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_SERIAL_ASSIGN_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_SERIAL_ASSIGN_ID ON LABEL_SERIAL_ASSIGN (LABEL_SERIAL_ASSIGN_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. LABEL_SERIAL_ASSIGN table has multiple records for LABEL_SERIAL_ASSIGN_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--LABEL_SN_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_SN_INSP_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_SN_INSP_ID ON LABEL_SN_INSP (LABEL_SN_INSP_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. LABEL_SN_INSP table has multiple records for LABEL_SN_INSP_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--OP_CRIT_REQ_TOOLS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX OP_CRIT_REQ_TOOLS_PK ON OP_CRIT_REQ_TOOLS ( OP_CRIT_REQ_TOOLS_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. OP_CRIT_REQ_TOOLS table has multiple records for OP_CRIT_REQ_TOOLS_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		
		--RI_CLAUSE_TO_CRIT_EXT
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX RI_CLAUSE_TO_CRIT_EXT_PK ON RI_CLAUSE_TO_CRIT_EXT ( RI_CLAUSE_TO_CRIT_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. RI_CLAUSE_TO_CRIT_EXT table has multiple records for RI_CLAUSE_TO_CRIT_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--RI_COMM_TO_CRIT_EXT
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX RI_COMM_TO_CRIT_EXT_PK ON RI_COMM_TO_CRIT_EXT ( RI_COMM_TO_CRIT_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. RI_COMM_TO_CRIT_EXT table has multiple records for RI_COMM_TO_CRIT_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--RI_CUSTOM_DATA
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX RI_CUSTOM_DATA001 ON RI_CUSTOM_DATA ( BUSINESS_UNIT, RISN, ELEMENT_ID, REVISION )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;
		
		--RI_DATE_CODE
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX RI_DATE_CODE004 ON RI_DATE_CODE ( BUSINESS_UNIT, LOT_CODE )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;
		
		--RI_PGRP_TO_CRIT_EXT
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX RI_PGRP_TO_CRIT_EXT_PK ON RI_PGRP_TO_CRIT_EXT ( RI_PGRP_TO_CRIT_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. RI_PGRP_TO_CRIT_EXT table has multiple records for RI_PGRP_TO_CRIT_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--SN_LOG_EVENT_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_HIST ( PART_NUMBER, SERIAL_NUMBER, WORK_ORDER, EVENT_TYPE, BUSINESS_UNIT, REVISION )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;
		
		--SN_LOG_EVENT_SUMMARY
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX SN_LOG_EVENT_SUMMARY001 ON SN_LOG_EVENT_SUMMARY ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. SN_LOG_EVENT_SUMMARY table has multiple records for PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--SN_LOG_EVENT_SUMMARY_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX SN_LOG_EVENT_SUMMARY_HIST001 ON SN_LOG_EVENT_SUMMARY_HIST ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. SN_LOG_EVENT_SUMMARY_HIST table has multiple records for PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, REVISION combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--SN_SPEC_INST_REVIEW_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX SN_SPEC_INST_REVIEW_HIST_PK ON SN_SPEC_INST_REVIEW_HIST ( SN_SPEC_INST_REVIEW_HIST_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. SN_SPEC_INST_REVIEW_HIST table has multiple records for SN_SPEC_INST_REVIEW_HIST_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		--SR_LETTER_DISTRIBUTION
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX SR_LETTER_DISTRIBUTION_PK ON SR_LETTER_DISTRIBUTION ( SR_LETTER_DISTRIBUTION_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. SR_LETTER_DISTRIBUTION table has multiple records for SR_LETTER_DISTRIBUTION_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

	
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