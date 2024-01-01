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
	
		
		--AM_COMM_TO_CRIT
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "AM_COMM_TO_CRIT002" ON "AM_COMM_TO_CRIT" ("BUSINESS_UNIT", "R_STATUS")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--AM_COMM_TO_CRIT_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "AM_COMM_TO_CRIT_HIST001" ON "AM_COMM_TO_CRIT_HIST" ( "BUSINESS_UNIT", "COMM_REF_NUM", "CRIT_CODE" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--AM_OBJ_COMMENTS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "AM_OBJ_COMMENTS002" ON "AM_OBJ_COMMENTS" ( "BUSINESS_UNIT", "R_STATUS" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--AM_TYPE_EXT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "AM_TYPE_PK_PRIMARY"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "AM_TYPE_EXT_PK" ON "AM_TYPE_EXT" ( "AM_TYPE_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--CA_SUPREC_POP_HEADER
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "CA_SUPREC_POP_HEADER1" ON "CA_SUPREC_POP_HEADER" ( "CASN", "CA_LETTER", "REVISION", "BUSINESS_UNIT" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--CONDITIONAL_FORMAT
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "CONDITIONAL_FORMAT_ID_01" ON "CONDITIONAL_FORMAT" ( "CONDITIONAL_FORMAT_ID" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--DATA_SEGMENT_SUP_OVERRIDE
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "DATA_SEGMENT_SUP_OVERRIDE_PK" ON "DATA_SEGMENT_SUP_OVERRIDE" ( "DATA_SEGMENT_SUP_OVERRIDE_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		---not tested---
		
	    --G_SN_TRANSACTIONS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "G_SN_TRANSACTIONS_PK" ON "G_SN_TRANSACTIONS" ( "G_SN_TRANSACTIONS_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--IP_COMM_CRIT_HIST
	    BEGIN
		    Execute IMMEDIATE 'DROP INDEX "IPCOMMCRITHIST001"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "IP_COMM_CRIT_HIST001"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "IP_COMM_CRIT_HIST002"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "IP_COMM_CRIT_HIST003"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

        BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "IP_COMM_CRIT_HIST001" ON "IP_COMM_CRIT_HIST" ( "BUSINESS_UNIT", "CRIT_CODE", "CRIT_STATUS" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "IP_COMM_CRIT_HIST002" ON "IP_COMM_CRIT_HIST" ( "BUSINESS_UNIT", "CRIT_CODE", "CRIT_REV" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

        BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "IP_COMM_CRIT_HIST003" ON "IP_COMM_CRIT_HIST" ( "CRIT_CODE", "BUSINESS_UNIT")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		--LABEL_CHECK_OUT_TOOL_NUM
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "LABEL_CHECK_OUT_TOOL_NUM_ID"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "LABEL_CHECK_OUT_TOOL_NUM_PK" ON "LABEL_CHECK_OUT_TOOL_NUM" ("LABEL_CHECK_OUT_TOOL_NUM_ID")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_GT_CAL
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "LABEL_GT_CAL_ID"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "LABEL_GT_CAL_PK" ON "LABEL_GT_CAL" ("LABEL_GT_CAL_ID")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_IP_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "LABEL_IP_INSP_ID"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "LABEL_IP_INSP_PK" ON "LABEL_IP_INSP" ("LABEL_IP_INSP_ID")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_NC_DFCT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "LABEL_NC_DFCT_ID"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "LABEL_NC_DFCT_PK" ON "LABEL_NC_DFCT" ("LABEL_NC_DFCT_ID")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_RI_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "LABEL_RI_INSP_ID"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "LABEL_RI_INSP_PK" ON "LABEL_RI_INSP" ("LABEL_RI_INSP_ID")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_SERIAL_ASSIGN
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "LABEL_SERIAL_ASSIGN_ID"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "LABEL_SERIAL_ASSIGN_PK" ON "LABEL_SERIAL_ASSIGN" ("LABEL_SERIAL_ASSIGN_ID")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--LABEL_SN_INSP
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "LABEL_SN_INSP_ID"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "LABEL_SN_INSP_PK" ON "LABEL_SN_INSP" ("LABEL_SN_INSP_ID")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

		--NC_TYPE_EXT
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "NC_TYPE_EXT001" ON "NC_TYPE_EXT" ( "BUSINESS_UNIT", "TYPE_CODE" )';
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
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX "RI_CLAUSE_TO_CRIT_EXT_PK" ON "RI_CLAUSE_TO_CRIT_EXT" ( "RI_CLAUSE_TO_CRIT_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--RI_COMM_TO_CRIT_EXT
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX "RI_COMM_TO_CRIT_EXT_PK" ON "RI_COMM_TO_CRIT_EXT" ( "RI_COMM_TO_CRIT_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--RI_CUSTOM_DATA
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "RI_CUSTOM_DATA001" ON "RI_CUSTOM_DATA" ( "BUSINESS_UNIT", "RISN", "ELEMENT_ID", "REVISION" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--RI_DATE_CODE
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "RI_DATE_CODE004" ON "RI_DATE_CODE" ( "BUSINESS_UNIT", "LOT_CODE" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--RI_PGRP_TO_CRIT_EXT
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX "RI_PGRP_TO_CRIT_EXT_PK" ON "RI_PGRP_TO_CRIT_EXT" ( "RI_PGRP_TO_CRIT_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--SN_LOG_EVENT_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "SN_LOG_EVENT_HIST001" ON "SN_LOG_EVENT_HIST" ( "PART_NUMBER", "SERIAL_NUMBER", "WORK_ORDER", "EVENT_TYPE", "BUSINESS_UNIT", "REVISION" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--SN_LOG_EVENT_SUMMARY
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "SN_LOG_EVENT_SUMMARY001" ON "SN_LOG_EVENT_SUMMARY" ( "PART_NUMBER", "SERIAL_NUMBER", "BUSINESS_UNIT")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--SN_LOG_EVENT_SUMMARY_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "SN_LOG_EVENT_SUMMARY_HIST001" ON "SN_LOG_EVENT_SUMMARY_HIST" ( "PART_NUMBER", "SERIAL_NUMBER", "BUSINESS_UNIT", "REVISION")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--SN_SPEC_INST_REVIEW_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX "SN_SPEC_INST_REVIEW_HIST_PK" ON "SN_SPEC_INST_REVIEW_HIST" ( "SN_SPEC_INST_REVIEW_HIST_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		--SR_ATTACHMENTS
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "SR_ATTACHMENTS002" ON "SR_ATTACHMENTS" ( "ATTACHMENT_GRP" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		--SR_LETTER_DISTRIBUTION
		BEGIN
            Execute IMMEDIATE 'CREATE  UNIQUE INDEX "SR_LETTER_DISTRIBUTION_PK" ON "SR_LETTER_DISTRIBUTION" ( "SR_LETTER_DISTRIBUTION_PK" )';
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