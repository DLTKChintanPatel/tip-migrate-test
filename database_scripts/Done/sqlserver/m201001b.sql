/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/01/2020
   versions: WEB
      issue: TWJ-1845
       desc: New Table APQ_TASK_PLAN_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201001b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	set @ex = dbo.tableExists('APQ_TASK_PLAN_HIST');
	if @ex < 1
	begin

        CREATE TABLE APQ_TASK_PLAN_HIST (
			TPSN numeric(10,0) NOT NULL,
			PARENT_TPSN numeric(10,0) NOT NULL,
			APQSN numeric(10,0) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			TASK_CODE nvarchar(10),
			TASK_DESC nvarchar(50),
			TASK_PLAN_MTSN numeric(10,0),
			ATTACH_GRP_TASK_PLAN numeric(10,0) NOT NULL,
			IS_TASK_PLAN_TEXT_REVISED nvarchar(1) NOT NULL,
			TASK_COMPLETE nvarchar(1) NOT NULL,
			DATE_COMPLETED datetime,
			COMPLETED_BY nvarchar(8),
			INSPECT_COMPLETE nvarchar(1) NOT NULL,
			DATE_INSPECTED datetime,
			INSPECTED_BY nvarchar(8),
			REVISION numeric(10,0) NOT NULL,
			WHO_MODIFIED nvarchar(8),
			DATE_MODIFIED datetime,
			TASK_ID numeric(10,0),
			PREDECESSOR_ID numeric(10,0),
			ASSIGN_TO nvarchar(8),
			DATE_ACTION_DUE datetime,
			DATE_EXTENDED datetime,
			EXTENDED_BY nvarchar(8),
			NEXT_ESC_DATE datetime,
			LAST_ESC_LOGINID nvarchar(8),
			TASK_SEQUENCE numeric(10,0),
			RESULT_MTSN numeric(10,0),
			ATTACH_GRP_RESULT numeric(10,0) NOT NULL,
			IS_RESULT_TEXT_REVISED nvarchar(1) NOT NULL,
			ESCSN numeric(10,0),
			IS_HEADER nvarchar(1) NOT NULL,
			PERCENT_COMPLETE numeric (3, 0),
			SCHEDULED_START_DATE datetime,
			RISK_ASSESSMENT_LEVEL nvarchar(20),
			OCCURRENCE numeric (10, 0),
			ORGANIZATION numeric (10, 0),
			EFFECTIVENESS numeric (10, 0),
			DAYS_REQUIRED numeric (4, 0),
			APQ_TASK_PLAN_PK numeric(10,0) NOT NULL,
			APQ_TASK_PLAN_HIST_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CONSTRAINT APQ_TASK_PLAN_HIST_PK PRIMARY KEY (APQ_TASK_PLAN_HIST_PK)
		);
	end;
	
	set @ex = dbo.indexExists('APQ_TASK_PLAN_HIST', 'APQ_TASK_PLAN_HIST001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX APQ_TASK_PLAN_HIST001 ON APQ_TASK_PLAN_HIST (TPSN,BUSINESS_UNIT,REVISION);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go