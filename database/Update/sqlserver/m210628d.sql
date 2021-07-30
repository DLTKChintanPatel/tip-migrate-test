/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/28/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add new columns RISK_PRIORITY_MED_THRES, RISK_PRIORITY_HIGH_THRES, RISK_PRIORITY_EXTR_THRES,RISK_PRIORITY_LOW_COLOR ,RISK_PRIORITY_MED_COLOR ,
             RISK_PRIORITY_HIGH_COLOR,RISK_PRIORITY_EXTR_COLOR ,RISK_PRIORITY_LOW_CA_REQ,RISK_PRIORITY_MED_CA_REQ,RISK_PRIORITY_HIGH_CA_REQ,RISK_PRIORITY_EXTR_CA_REQ
             LIMIT_TASK_PLAN_COMPLETE,SPECIFIED_RPN,REQ_ALL_LINKED_CA_CLS,ALW_TASK_PLAN_COMPLETE_WO_CA,REQ_CLS_CA_FOR_TASK_PLAN_COMP,TRANSFER_TEXT_FOR_CA,USE_RSK_TYPE_TO_CA_TYPE_REL
             TO RSK_TYPE_HIST TABLE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210628d'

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
	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_MED_THRES');
	if @ex < 1
	begin
	    ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_MED_THRES numeric(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_HIGH_THRES');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_HIGH_THRES NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_EXTR_THRES');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_EXTR_THRES NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_LOW_COLOR');
	if @ex < 1
	begin
        ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_LOW_COLOR NVARCHAR(7);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_MED_COLOR');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_MED_COLOR NVARCHAR(7);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_HIGH_COLOR');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_HIGH_COLOR NVARCHAR(7);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_EXTR_COLOR');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_EXTR_COLOR NVARCHAR(7);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_LOW_CA_REQ');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_LOW_CA_REQ NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_MED_CA_REQ');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_MED_CA_REQ NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_HIGH_CA_REQ');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_HIGH_CA_REQ NVARCHAR(1) DEFAULT 'T' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_EXTR_CA_REQ');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_EXTR_CA_REQ NVARCHAR(1) DEFAULT 'T' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'LIMIT_TASK_PLAN_COMPLETE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD LIMIT_TASK_PLAN_COMPLETE NVARCHAR(1) DEFAULT 'N' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'SPECIFIED_RPN');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD SPECIFIED_RPN numeric(10,0) DEFAULT 0 NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'REQ_ALL_LINKED_CA_CLS');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD REQ_ALL_LINKED_CA_CLS NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'ALW_TASK_PLAN_COMPLETE_WO_CA');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD ALW_TASK_PLAN_COMPLETE_WO_CA NVARCHAR(1) DEFAULT 'N' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'REQ_CLS_CA_FOR_TASK_PLAN_COMP');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD REQ_CLS_CA_FOR_TASK_PLAN_COMP NVARCHAR(1) DEFAULT 'N' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'TRANSFER_TEXT_FOR_CA');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD TRANSFER_TEXT_FOR_CA NVARCHAR(1) DEFAULT 'T' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'USE_RSK_TYPE_TO_CA_TYPE_REL');
	if @ex < 1
	begin
       ALTER TABLE RSK_TYPE_HIST ADD USE_RSK_TYPE_TO_CA_TYPE_REL NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'ESC_NOTIFY_WCA');
	if @ex = 1
	begin
		EXEC sp_rename 'RSK_TYPE_HIST.ESC_NOTIFY_WCA', 'ESC_NOTIFY_WP', 'COLUMN';
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'ESC_OVERDUE_WCA');
	if @ex = 1
	begin
		EXEC sp_rename 'RSK_TYPE_HIST.ESC_OVERDUE_WCA', 'ESC_OVERDUE_WP', 'COLUMN';
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'ALW_VD_FROM_WCA');
	if @ex = 1
	begin
		EXEC sp_rename 'RSK_TYPE_HIST.ALW_VD_FROM_WCA', 'ALW_VD_FROM_WP', 'COLUMN';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go