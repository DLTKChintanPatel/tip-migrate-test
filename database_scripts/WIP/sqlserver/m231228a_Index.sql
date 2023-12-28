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
          
	--RI_CLAUSE_TO_CRIT_EXT
	set @ex = dbo.indexExists('RI_CLAUSE_TO_CRIT_EXT', 'RI_CLAUSE_TO_CRIT_PK');
	if @ex >= 1
	begin
	    DROP INDEX RI_CLAUSE_TO_CRIT_PK ON RI_CLAUSE_TO_CRIT_EXT;
	end;
	CREATE UNIQUE INDEX RI_CLAUSE_TO_CRIT_PK ON RI_CLAUSE_TO_CRIT_EXT ( RI_CLAUSE_TO_CRIT_PK );
	            
	--RI_COMM_TO_CRIT_EXT
	set @ex = dbo.indexExists('RI_COMM_TO_CRIT_EXT', 'RI_COMM_TO_CRIT_PK');
	if @ex >= 1
	begin
	    DROP INDEX RI_COMM_TO_CRIT_PK ON RI_COMM_TO_CRIT_EXT;
	end;
	CREATE UNIQUE INDEX RI_COMM_TO_CRIT_PK ON RI_COMM_TO_CRIT_EXT ( RI_COMM_TO_CRIT_PK );
	            
	--RI_CUSTOM_DATA
	set @ex = dbo.indexExists('RI_CUSTOM_DATA', 'RI_CUSTOM_DATA001');
	if @ex >= 1
	begin
	    DROP INDEX RI_CUSTOM_DATA001 ON RI_CUSTOM_DATA;
	end;
	CREATE INDEX RI_CUSTOM_DATA001 ON RI_CUSTOM_DATA ( BUSINESS_UNIT, RISN, ELEMENT_ID, REVISION );
	
	--RI_DATE_CODE
	set @ex = dbo.indexExists('RI_DATE_CODE', 'RI_DATE_CODE004');
	if @ex >= 1
	begin
	    DROP INDEX RI_DATE_CODE004 ON RI_DATE_CODE;
	end;
	CREATE INDEX RI_DATE_CODE004 ON RI_DATE_CODE ( BUSINESS_UNIT, LOT_CODE );
	
	            
	--RI_PGRP_TO_CRIT_EXT
	set @ex = dbo.indexExists('RI_PGRP_TO_CRIT_EXT', 'RI_PGRP_TO_CRIT_PK');
	if @ex >= 1
	begin
	    DROP INDEX RI_PGRP_TO_CRIT_PK ON RI_PGRP_TO_CRIT_EXT;
	end;
	CREATE UNIQUE INDEX RI_PGRP_TO_CRIT_PK ON RI_PGRP_TO_CRIT_EXT ( RI_PGRP_TO_CRIT_PK );
	
	--SN_LOG_EVENT_HIST
	set @ex = dbo.indexExists('SN_LOG_EVENT_HIST', 'SN_LOG_EVENT_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_HIST;
	end;
	CREATE INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_HIST ( PART_NUMBER, SERIAL_NUMBER, WORK_ORDER, EVENT_TYPE, BUSINESS_UNIT, REVISION );
	
	--SN_LOG_EVENT_SUMMARY
	set @ex = dbo.indexExists('SN_LOG_EVENT_SUMMARY', 'SN_LOG_EVENT_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_SUMMARY;
	end;
	CREATE INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_SUMMARY ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT );
	
	--SN_LOG_EVENT_SUMMARY_HIST
	set @ex = dbo.indexExists('SN_LOG_EVENT_SUMMARY_HIST', 'SN_LOG_EVENT_SUMMARY_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX SN_LOG_EVENT_SUMMARY_HIST001 ON SN_LOG_EVENT_SUMMARY_HIST;
	end;
	CREATE INDEX SN_LOG_EVENT_SUMMARY_HIST001 ON SN_LOG_EVENT_SUMMARY_HIST ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, REVISION );

	
	--SN_SPEC_INST_REVIEW_HIST
	set @ex = dbo.indexExists('SN_SPEC_INST_REVIEW_HIST', 'SN_LOG_EVENT_SUMMARY001');
	if @ex >= 1
	begin
	    DROP INDEX SN_LOG_EVENT_SUMMARY001 ON SN_SPEC_INST_REVIEW_HIST;
	end;
	CREATE UNIQUE INDEX SN_LOG_EVENT_SUMMARY001 ON SN_SPEC_INST_REVIEW_HIST ( PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT );
   
	
	--SR_ATTACHMENTS
	set @ex = dbo.indexExists('SR_ATTACHMENTS', 'SR_ATTACHMENTS002');
	if @ex >= 1
	begin
	    DROP INDEX SR_ATTACHMENTS002 ON SR_ATTACHMENTS;
	end;
	CREATE INDEX SR_ATTACHMENTS002 ON SR_ATTACHMENTS ( ATTACHMENT_GRP );
	
	--SR_LETTER_DISTRIBUTION
	set @ex = dbo.indexExists('SR_LETTER_DISTRIBUTION', 'SR_LETTER_DISTRIBUTION_PK');
	if @ex >= 1
	begin
	    DROP INDEX SR_LETTER_DISTRIBUTION_PK ON SR_LETTER_DISTRIBUTION;
	end;
	CREATE UNIQUE INDEX SR_LETTER_DISTRIBUTION_PK ON SR_LETTER_DISTRIBUTION ( SR_LETTER_DISTRIBUTION_PK );
	
	

	
	

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go