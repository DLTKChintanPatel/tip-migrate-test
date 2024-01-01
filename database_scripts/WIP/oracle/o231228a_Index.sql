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