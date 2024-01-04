/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Add G_PROGRAM_CODE_REL_PK as an non-clustered unique index  in G_PROGRAM_CODE_REL table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  indexCount NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o231011e';
  res := update_begin_step(filename, '10.17.1');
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
		--- Mismatch in Oracle Start

		--- 1. AC_EXPORT_LICENSE
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_PK ON AC_EXPORT_LICENSE (AC_EXPORT_LICENSE_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE001 ON AC_EXPORT_LICENSE (ELSN, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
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
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_AUDIT001 ON AC_EXPORT_LICENSE_AUDIT (ELSN, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		--- 3. AC_EXPORT_LICENSE_DETAIL
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_DETAIL001 ON AC_EXPORT_LICENSE_DETAIL (DETAIL_ELSN, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_DETAIL_PK ON AC_EXPORT_LICENSE_DETAIL (AC_EXPORT_LICENSE_DETAIL_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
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
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_EXPORT_LICENSE_DET_AUDIT001 ON AC_EXPORT_LICENSE_DETAIL_AUDIT (DETAIL_ELSN, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		---5. AC_GRP_TO_ATTACH
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_GRP_TO_ATTACH_PK ON AC_GRP_TO_ATTACH (AC_GRP_TO_ATTACH_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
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
        END;

		--- 6. AC_ID_COUNTRY_CODE_REL

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_ID_COUNTRY_CODE_REL_PK ON AC_ID_COUNTRY_CODE_REL (AC_ID_COUNTRY_CODE_REL_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_ID_COUNTRY_CODE_REL01 ON AC_ID_COUNTRY_CODE_REL (LOGINID, COUNTRY_CODE)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		--7. AC_ID_COUNTRY_CODE_REL_AUDIT
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_ID_CNTRY_CODE_REL_AUDIT_PK ON AC_ID_COUNTRY_CODE_REL_AUDIT (AC_ID_CNTRY_CODE_REL_AUDIT_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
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
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AC_PERSONNEL_TITLE1 ON AC_PERSONNEL_TITLE (PERSONNEL_TITLE, BUSINESS_UNIT))';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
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
        END;

        --12. G_AGENT_LOG
        BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_AGENT_LOG_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_AGENT_LOG_ID_PK ON G_AGENT_LOG ("LOG_ID")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

        --14. Problem G_VENDOR_SUBTIERS_HIST001 is unique in hbm but not in dev_sql and habib_16_1.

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
        END;

		--SR_ATTACHMENTS
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX SR_ATTACHMENTS002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX SR_ATTACHMENTS002 ON SR_ATTACHMENTS ( ATTACHMENT_GRP )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		--STG_ALT_ITEM
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX STG_ALT_ITEM_ID';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX STG_ALT_ITEM_PK ON STG_ALT_ITEM ( STG_ALT_ITEM_ID )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		--STG_PO_LINE_ITEM
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX STG_PO_LINE_ITEME_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX STG_PO_LINE_ITEM_PK ON STG_PO_LINE_ITEM ( PO_LINE_ITEM_ID )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		--TM_PERSONNEL
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX TM_PERSONNEL002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX TM_PERSONNEL002 ON TM_PERSONNEL ( PERSONNEL_ID )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		--- Mismatch in Oracle End

		
		
		--AM_COMM_TO_CRIT_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST ( BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--AM_OBJ_COMMENTS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS ( BUSINESS_UNIT, R_STATUS )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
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
        END;
		
		--CA_SUPREC_POP_HEADER
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CA_SUPREC_POP_HEADER1 ON CA_SUPREC_POP_HEADER ( CASN, CA_LETTER, REVISION, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--DATA_SEGMENT_SUP_OVERRIDE
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX DATA_SEGMENT_SUP_OVERRIDE_PK ON DATA_SEGMENT_SUP_OVERRIDE ( DATA_SEGMENT_SUP_OVERRIDE_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		---not tested---
		
	    --G_SN_TRANSACTIONS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_SN_TRANSACTIONS_PK ON G_SN_TRANSACTIONS ( G_SN_TRANSACTIONS_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		--LABEL_CHECK_OUT_TOOL_NUM
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_CHECK_OUT_TOOL_NUM_ID';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_CHECK_OUT_TOOL_NUM_PK ON LABEL_CHECK_OUT_TOOL_NUM (LABEL_CHECK_OUT_TOOL_NUM_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_GT_CAL
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_GT_CAL_ID';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_GT_CAL_PK ON LABEL_GT_CAL (LABEL_GT_CAL_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_IP_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_IP_INSP_ID';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_IP_INSP_PK ON LABEL_IP_INSP (LABEL_IP_INSP_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_NC_DFCT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_NC_DFCT_ID';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_NC_DFCT_PK ON LABEL_NC_DFCT (LABEL_NC_DFCT_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_RI_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_RI_INSP_ID';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_RI_INSP_PK ON LABEL_RI_INSP (LABEL_RI_INSP_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_SERIAL_ASSIGN
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_SERIAL_ASSIGN_ID';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_SERIAL_ASSIGN_PK ON LABEL_SERIAL_ASSIGN (LABEL_SERIAL_ASSIGN_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_SN_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX LABEL_SN_INSP_ID';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX LABEL_SN_INSP_PK ON LABEL_SN_INSP (LABEL_SN_INSP_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--OP_CRIT_REQ_TOOLS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX OP_CRIT_REQ_TOOLS_PK ON OP_CRIT_REQ_TOOLS ( OP_CRIT_REQ_TOOLS_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		--RI_CLAUSE_TO_CRIT_EXT
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX RI_CLAUSE_TO_CRIT_EXT_PK ON RI_CLAUSE_TO_CRIT_EXT ( RI_CLAUSE_TO_CRIT_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--RI_COMM_TO_CRIT_EXT
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX RI_COMM_TO_CRIT_EXT_PK ON RI_COMM_TO_CRIT_EXT ( RI_COMM_TO_CRIT_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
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
        END;
		
		--SN_LOG_EVENT_SUMMARY_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX SN_LOG_EVENT_SUMMARY_HIST001 ON SN_LOG_EVENT_SUMMARY_HIST ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--SN_SPEC_INST_REVIEW_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX SN_SPEC_INST_REVIEW_HIST_PK ON SN_SPEC_INST_REVIEW_HIST ( SN_SPEC_INST_REVIEW_HIST_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		--SR_ATTACHMENTS
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX SR_ATTACHMENTS002 ON SR_ATTACHMENTS ( ATTACHMENT_GRP )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		--SR_LETTER_DISTRIBUTION
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX SR_LETTER_DISTRIBUTION_PK ON SR_LETTER_DISTRIBUTION ( SR_LETTER_DISTRIBUTION_PK )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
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