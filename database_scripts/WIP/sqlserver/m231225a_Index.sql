/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Add AM_COMM_TO_CRIT002 as an non-clustered unique index  in AM_COMM_TO_CRIT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231301e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------	
	
	--AM_COMM_TO_CRIT
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT', 'AM_COMM_TO_CRIT002');
	if @ex >= 1
	begin
	    DROP INDEX AM_COMM_TO_CRIT002 ON AM_COMM_TO_CRIT;
	end;
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT', 'AM_COMM_TO_CRIT002');
    if @ex < 1
    begin
		CREATE INDEX AM_COMM_TO_CRIT002 ON AM_COMM_TO_CRIT ( BUSINESS_UNIT, R_STATUS );
    end;
	
	
	--AM_COMM_TO_CRIT_HIST
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT_HIST', 'AM_COMM_TO_CRIT_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST;
	end;
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT_HIST', 'AM_COMM_TO_CRIT_HIST001');
    if @ex < 1
    begin
		CREATE INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST ( BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE );
    end;
	

	--AM_OBJ_COMMENTS
	set @ex = dbo.indexExists('AM_OBJ_COMMENTS', 'AM_OBJ_COMMENTS002');
	if @ex >= 1
	begin
	    DROP INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS;
	end;
	set @ex = dbo.indexExists('AM_OBJ_COMMENTS', 'AM_OBJ_COMMENTS002');
    if @ex < 1
    begin
		CREATE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS ( BUSINESS_UNIT, R_STATUS );
    end;


	
	--CA_SUPREC_POP_HEADER
	set @ex = dbo.indexExists('CA_SUPREC_POP_HEADER', 'CA_SUPREC_POP_HEADER_AUDIT1');
	if @ex >= 1
	begin
	    DROP INDEX CA_SUPREC_POP_HEADER_AUDIT1 ON CA_SUPREC_POP_HEADER;
	end;

	
	--CONDITIONAL_FORMAT
	set @ex = dbo.indexExists('CONDITIONAL_FORMAT', 'CONDITIONAL_FORMAT_ID_01');
	if @ex >= 1
	begin
	    DROP INDEX CONDITIONAL_FORMAT_ID_01 ON CONDITIONAL_FORMAT;
	end;
	set @ex = dbo.indexExists('CONDITIONAL_FORMAT', 'CONDITIONAL_FORMAT_ID_01');
    if @ex < 1
    begin
		CREATE UNIQUE INDEX CONDITIONAL_FORMAT_ID_01 ON CONDITIONAL_FORMAT ( CONDITIONAL_FORMAT_ID );
    end;


	
	--IP_COMM_CRIT_HIST
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IPCOMMCRITHIST001');
	if @ex >= 1
	begin
	    DROP INDEX IPCOMMCRITHIST001 ON IP_COMM_CRIT_HIST;
	end;
	
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX IP_COMM_CRIT_HIST001 ON IP_COMM_CRIT_HIST;
	end;
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST001');
	if @ex < 1
	begin
		CREATE INDEX IP_COMM_CRIT_HIST001 ON IP_COMM_CRIT_HIST ( BUSINESS_UNIT, CRIT_CODE, CRIT_STATUS );
	end;
	
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST002');
	if @ex >= 1
	begin
	    DROP INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST;
	end;
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST002');
	if @ex < 1
	begin
		CREATE INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST ( BUSINESS_UNIT, CRIT_CODE, CRIT_REV );
	end;
	
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST003');
	if @ex >= 1
	begin
	    DROP INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST;
	end;
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST003');
	if @ex < 1
	begin
		CREATE INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST ( CRIT_CODE, BUSINESS_UNIT );
	end;
	
	--LABEL_CHECK_OUT_TOOL_NUM
	set @ex = dbo.indexExists('LABEL_CHECK_OUT_TOOL_NUM', 'LABEL_CHECK_OUT_TOOL_NUM_PK');
	if @ex > 0
	begin
	    DROP INDEX LABEL_CHECK_OUT_TOOL_NUM_PK ON LABEL_CHECK_OUT_TOOL_NUM;
	end;
	set @ex = dbo.indexExists('LABEL_CHECK_OUT_TOOL_NUM', 'LABEL_CHECK_OUT_TOOL_NUM_ID');
	if @ex < 1
	begin
	   CREATE UNIQUE INDEX LABEL_CHECK_OUT_TOOL_NUM_ID ON LABEL_CHECK_OUT_TOOL_NUM ( LABEL_CHECK_OUT_TOOL_NUM_ID );
	end;
	
	--LABEL_GT_CAL
	set @ex = dbo.indexExists('LABEL_GT_CAL', 'LABEL_GT_CAL_PK');
	if @ex > 0
	begin
	    DROP INDEX LABEL_GT_CAL_PK ON LABEL_GT_CAL;
	end;
	set @ex = dbo.indexExists('LABEL_GT_CAL', 'LABEL_GT_CAL_ID');
	if @ex < 1
	begin
	   CREATE UNIQUE INDEX LABEL_GT_CAL_ID ON LABEL_GT_CAL ( LABEL_GT_CAL_ID );
	end;
	
	--LABEL_IP_INSP
	set @ex = dbo.indexExists('LABEL_IP_INSP', 'LABEL_IP_INSP_PK');
	if @ex > 0
	begin
	    DROP INDEX LABEL_IP_INSP_PK ON LABEL_IP_INSP;
	end;
	set @ex = dbo.indexExists('LABEL_IP_INSP', 'LABEL_IP_INSP_ID');
	if @ex < 1
	begin
	   CREATE UNIQUE INDEX LABEL_IP_INSP_ID ON LABEL_IP_INSP ( LABEL_IP_INSP_ID );
	end;

	
	--LABEL_NC_DFCT
	set @ex = dbo.indexExists('LABEL_NC_DFCT', 'LABEL_NC_DFCT_PK');
	if @ex > 0
	begin
	    DROP INDEX LABEL_NC_DFCT_PK ON LABEL_NC_DFCT;
	end;
	set @ex = dbo.indexExists('LABEL_NC_DFCT', 'LABEL_NC_DFCT_ID');
	if @ex < 1
	begin
	   CREATE UNIQUE INDEX LABEL_NC_DFCT_ID ON LABEL_NC_DFCT ( LABEL_NC_DFCT_ID );
	end;


	
	--LABEL_RI_INSP
	set @ex = dbo.indexExists('LABEL_RI_INSP', 'LABEL_RI_INSP_PK');
	if @ex > 0
	begin
	    DROP INDEX LABEL_RI_INSP_PK ON LABEL_RI_INSP;
	end;
	set @ex = dbo.indexExists('LABEL_RI_INSP', 'LABEL_RI_INSP_ID');
	if @ex < 1
	begin
	   CREATE UNIQUE INDEX LABEL_RI_INSP_ID ON LABEL_RI_INSP ( LABEL_RI_INSP_ID );
	end;
	
	--LABEL_SERIAL_ASSIGN
	set @ex = dbo.indexExists('LABEL_SERIAL_ASSIGN', 'LABEL_SERIAL_ASSIGN_PK');
	if @ex > 0
	begin
	    DROP INDEX LABEL_SERIAL_ASSIGN_PK ON LABEL_SERIAL_ASSIGN;
	end;
	set @ex = dbo.indexExists('LABEL_SERIAL_ASSIGN', 'LABEL_SERIAL_ASSIGN_ID');
	if @ex < 1
	begin
	   CREATE UNIQUE INDEX LABEL_SERIAL_ASSIGN_ID ON LABEL_SERIAL_ASSIGN ( LABEL_SERIAL_ASSIGN_ID );
	end;

	
	--LABEL_SN_INSP
	set @ex = dbo.indexExists('LABEL_SN_INSP', 'LABEL_SN_INSP_PK');
	if @ex > 0
	begin
	    DROP INDEX LABEL_SN_INSP_PK ON LABEL_SN_INSP;
	end;
	set @ex = dbo.indexExists('LABEL_SN_INSP', 'LABEL_SN_INSP_ID');
	if @ex < 1
	begin
	   CREATE UNIQUE INDEX LABEL_SN_INSP_ID ON LABEL_SN_INSP ( LABEL_SN_INSP_ID );
	end;


	
	--NC_TYPE_EXT
	set @ex = dbo.indexExists('NC_TYPE_EXT', 'NC_TYPE_EXT001');
	if @ex > 0
	begin
	    DROP INDEX NC_TYPE_EXT001 ON NC_TYPE_EXT;
	end;
	set @ex = dbo.indexExists('NC_TYPE_EXT', 'NC_TYPE_EXT001');
    if @ex < 1
    begin
		CREATE UNIQUE INDEX NC_TYPE_EXT001 ON NC_TYPE_EXT ( BUSINESS_UNIT, TYPE_CODE );
    end;
	
	
	--RI_CLAUSE_TO_CRIT_EXT
	set @ex = dbo.indexExists('RI_CLAUSE_TO_CRIT_EXT', 'RI_CLAUSE_TO_CRIT_EXT_PK');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX RI_CLAUSE_TO_CRIT_EXT_PK ON RI_CLAUSE_TO_CRIT_EXT ( RI_CLAUSE_TO_CRIT_PK );
	end;
	
	            
	--RI_COMM_TO_CRIT_EXT
	set @ex = dbo.indexExists('RI_COMM_TO_CRIT_EXT', 'RI_COMM_TO_CRIT_EXT_PK');
	if @ex < 1
	begin
	   CREATE UNIQUE INDEX RI_COMM_TO_CRIT_EXT_PK ON RI_COMM_TO_CRIT_EXT ( RI_COMM_TO_CRIT_PK );
	end;
	
	
	
	            
	--RI_CUSTOM_DATA
	set @ex = dbo.indexExists('RI_CUSTOM_DATA', 'RI_CUSTOM_DATA001');
	if @ex >= 1
	begin
	    DROP INDEX RI_CUSTOM_DATA001 ON RI_CUSTOM_DATA;
	end;
	set @ex = dbo.indexExists('RI_CUSTOM_DATA', 'RI_CUSTOM_DATA001');
	if @ex < 1
	begin
	   CREATE INDEX RI_CUSTOM_DATA001 ON RI_CUSTOM_DATA ( BUSINESS_UNIT, RISN, ELEMENT_ID, REVISION );
	end;
	
	
	
	--RI_DATE_CODE
	set @ex = dbo.indexExists('RI_DATE_CODE', 'RI_DATE_CODE004');
	if @ex >= 1
	begin
	    DROP INDEX RI_DATE_CODE004 ON RI_DATE_CODE;
	end;
	set @ex = dbo.indexExists('RI_DATE_CODE', 'RI_DATE_CODE004');
	if @ex < 1
	begin
	    CREATE INDEX RI_DATE_CODE004 ON RI_DATE_CODE ( BUSINESS_UNIT, LOT_CODE );
	end;
	
	
	            
	--RI_PGRP_TO_CRIT_EXT
	set @ex = dbo.indexExists('RI_PGRP_TO_CRIT_EXT', 'RI_PGRP_TO_CRIT_EXT_PK');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX RI_PGRP_TO_CRIT_EXT_PK ON RI_PGRP_TO_CRIT_EXT ( RI_PGRP_TO_CRIT_PK );
	end;
	
	
	--SN_LOG_EVENT_HIST
	set @ex = dbo.indexExists('SN_LOG_EVENT_HIST', 'SN_LOG_EVENT_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_HIST;
	end;
	set @ex = dbo.indexExists('SN_LOG_EVENT_HIST', 'SN_LOG_EVENT_HIST001');
	if @ex < 1
	begin
	    CREATE INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_HIST ( PART_NUMBER, SERIAL_NUMBER, WORK_ORDER, EVENT_TYPE, BUSINESS_UNIT, REVISION );
	end;
	
	
	
	
	--SN_LOG_EVENT_SUMMARY
	set @ex = dbo.indexExists('SN_LOG_EVENT_SUMMARY', 'SN_LOG_EVENT_SUMMARY001');
	if @ex >= 1
	begin
	    DROP INDEX SN_LOG_EVENT_SUMMARY001 ON SN_LOG_EVENT_SUMMARY;
	end;
	set @ex = dbo.indexExists('SN_LOG_EVENT_SUMMARY', 'SN_LOG_EVENT_SUMMARY001');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX SN_LOG_EVENT_SUMMARY001 ON SN_LOG_EVENT_SUMMARY ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT );
	end;
	
	
	
	
	--SN_LOG_EVENT_SUMMARY_HIST
	set @ex = dbo.indexExists('SN_LOG_EVENT_SUMMARY_HIST', 'SN_LOG_EVENT_SUMMARY_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX SN_LOG_EVENT_SUMMARY_HIST001 ON SN_LOG_EVENT_SUMMARY_HIST;
	end;
	set @ex = dbo.indexExists('SN_LOG_EVENT_SUMMARY_HIST', 'SN_LOG_EVENT_SUMMARY_HIST001');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX SN_LOG_EVENT_SUMMARY_HIST001 ON SN_LOG_EVENT_SUMMARY_HIST ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, REVISION );
	end;
	
	
	

	
	--SN_SPEC_INST_REVIEW_HIST
	set @ex = dbo.indexExists('SN_SPEC_INST_REVIEW_HIST', 'SN_SPEC_INST_REVIEW_HIST_PK');
	if @ex >= 1
	begin
	    DROP INDEX SN_SPEC_INST_REVIEW_HIST_PK ON SN_SPEC_INST_REVIEW_HIST;
	end;
	set @ex = dbo.indexExists('SN_SPEC_INST_REVIEW_HIST', 'SN_SPEC_INST_REVIEW_HIST_PK');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX SN_SPEC_INST_REVIEW_HIST_PK ON SN_SPEC_INST_REVIEW_HIST ( SN_SPEC_INST_REVIEW_HIST_PK );
	end;
	
	
	
   
	
	--SR_ATTACHMENTS
	set @ex = dbo.indexExists('SR_ATTACHMENTS', 'SR_ATTACHMENTS002');
	if @ex >= 1
	begin
	    DROP INDEX SR_ATTACHMENTS002 ON SR_ATTACHMENTS;
	end;
	set @ex = dbo.indexExists('SR_ATTACHMENTS', 'SR_ATTACHMENTS002');
	if @ex < 1
	begin
	    CREATE INDEX SR_ATTACHMENTS002 ON SR_ATTACHMENTS ( ATTACHMENT_GRP );
	end;
	
	
	
	
	--SR_LETTER_DISTRIBUTION
	set @ex = dbo.indexExists('SR_LETTER_DISTRIBUTION', 'SR_LETTER_DISTRIBUTION_PK');
	if @ex >= 1
	begin
	    DROP INDEX SR_LETTER_DISTRIBUTION_PK ON SR_LETTER_DISTRIBUTION;
	end;
	set @ex = dbo.indexExists('SR_LETTER_DISTRIBUTION', 'SR_LETTER_DISTRIBUTION_PK');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX SR_LETTER_DISTRIBUTION_PK ON SR_LETTER_DISTRIBUTION ( SR_LETTER_DISTRIBUTION_PK );
	end;
	
	
	
	

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go