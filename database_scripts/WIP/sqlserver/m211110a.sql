/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 11/10/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Change NUMERIC(10,0) to NUMERIC(14,4) for a range of Fleet Management-related columns
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211110a'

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

	set @ex = dbo.columnExists('SN_LOG_EVENT_SUMMARY', 'CURRENT_INTERVAL_HOURS');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_SUMMARY ALTER COLUMN CURRENT_INTERVAL_HOURS NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOG_EVENT_SUMMARY', 'TOTAL_INTERVAL_HOURS');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_SUMMARY ALTER COLUMN TOTAL_INTERVAL_HOURS NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOG_EVENT_SUMMARY', 'CURRENT_INTERVAL_USE');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_SUMMARY ALTER COLUMN CURRENT_INTERVAL_USE NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOG_EVENT_SUMMARY', 'TOTAL_INTERVAL_USE');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_SUMMARY ALTER COLUMN TOTAL_INTERVAL_USE NUMERIC(14,4) NOT NULL;
	end;

	set @ex = dbo.columnExists('SN_LOG_EVENT_SUMMARY_HIST', 'CURRENT_INTERVAL_HOURS');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_SUMMARY_HIST ALTER COLUMN CURRENT_INTERVAL_HOURS NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOG_EVENT_SUMMARY_HIST', 'TOTAL_INTERVAL_HOURS');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_SUMMARY_HIST ALTER COLUMN TOTAL_INTERVAL_HOURS NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOG_EVENT_SUMMARY_HIST', 'CURRENT_INTERVAL_USE');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_SUMMARY_HIST ALTER COLUMN CURRENT_INTERVAL_USE NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOG_EVENT_SUMMARY_HIST', 'TOTAL_INTERVAL_USE');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_SUMMARY_HIST ALTER COLUMN TOTAL_INTERVAL_USE NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOG_EVENT', 'INTERVAL_ITEM_HOURS');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT ALTER COLUMN INTERVAL_ITEM_HOURS NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOG_EVENT_HIST', 'INTERVAL_ITEM_HOURS');
	if @ex > 0
	begin
		ALTER TABLE SN_LOG_EVENT_HIST ALTER COLUMN INTERVAL_ITEM_HOURS NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'INTERVAL_HOURS');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN INTERVAL_HOURS NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'INTERVAL_HOURS_WARN');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN INTERVAL_HOURS_WARN NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'LIFE_LIMIT_HOURS');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN LIFE_LIMIT_HOURS NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'LIFE_HOURS_WARN');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN LIFE_HOURS_WARN NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'INTERVAL_USE');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN INTERVAL_USE NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'INTERVAL_USE_WARN');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN INTERVAL_USE_WARN NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'LIFE_LIMIT_USE');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN LIFE_LIMIT_USE NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'LIFE_USE_WARN');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN LIFE_USE_WARN NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'LIFE_USE');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ALTER COLUMN LIFE_USE NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'INTERVAL');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_INT_CONTROL ALTER COLUMN INTERVAL NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'WARN_AT');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_INT_CONTROL ALTER COLUMN WARN_AT NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'LIFE_LIMIT');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_INT_CONTROL ALTER COLUMN LIFE_LIMIT NUMERIC(14,4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'LIFE_LIMIT_WARN_AT');
	if @ex > 0
	begin
		ALTER TABLE G_ITEM_MASTER_INT_CONTROL ALTER COLUMN LIFE_LIMIT_WARN_AT NUMERIC(14,4) NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
