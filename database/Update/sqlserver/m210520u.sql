/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/17/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: New Table FME_TASK_PLAN_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210520u'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	set @ex = dbo.tableExists('FME_TASK_PLAN_HIST');
	if @ex < 1
	begin

        CREATE TABLE FME_TASK_PLAN_HIST (
			TPSN numeric(10,0) NOT NULL,
			FMESN numeric(10,0) NOT NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            ITEM nvarchar(255),
            FUNCTIONS nvarchar(255),
            REQUIREMENTS nvarchar(255),
            FAILURE_MODE nvarchar(255),
            EFFECTS nvarchar(255),
            SEVERITY numeric(10, 0),
            CLASS nvarchar(1),
            CAUSES nvarchar(255),
            PREVENTION_CONTROL nvarchar(255),
            OCCURRENCE numeric(10, 0),
            DETECTION_CONTROL nvarchar(255),
            DETECTION numeric(10, 0),
            CA_REQUIRED nvarchar(1) NOT NULL DEFAULT 'F',
            CANUMBER nvarchar(10),
            RPN numeric(10, 0),
            ACTION nvarchar(255),
            RE_EVAL_SEVERITY numeric(10, 0),
            RE_EVAL_OCCURRENCE numeric(10, 0),
            RE_EVAL_DETECTION numeric(10, 0),
            RE_EVAL_RPN numeric(10, 0),
            TASK_COMPLETE nvarchar(1) NOT NULL DEFAULT 'F',
            DATE_COMPLETED datetime,
            COMPLETED_BY nvarchar(8),
            REVISION numeric(10, 0) NOT NULL,
            WHO_MODIFIED nvarchar(8),
            DATE_MODIFIED datetime,
            ASSIGN_TO nvarchar(8),
            DATE_ACTION_DUE datetime,
            DATE_EXTENDED datetime,
            EXTENDED_BY nvarchar(8),
            NEXT_ESC_DATE datetime,
			LAST_ESC_DATE datetime,
            LAST_ESC_LOGINID nvarchar(8),
            TASK_SEQUENCE numeric(10, 0),
            ESCSN numeric(10, 0),
			FME_TASK_PLAN_PK numeric(10,0) NOT NULL,
			FME_TASK_PLAN_HIST_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CONSTRAINT FME_TASK_PLAN_HIST_PK PRIMARY KEY (FME_TASK_PLAN_HIST_PK)
		);
	end;
	
	set @ex = dbo.indexExists('FME_TASK_PLAN_HIST', 'FME_TASK_PLAN_HIST001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX FME_TASK_PLAN_HIST001 ON FME_TASK_PLAN_HIST (TPSN,BUSINESS_UNIT,REVISION);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go