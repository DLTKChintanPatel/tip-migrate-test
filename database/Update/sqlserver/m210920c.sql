/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/20/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Create new table SN_EVENT_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210920c'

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


	set @ex = dbo.tableExists('SN_EVENT_HIST');
	if @ex < 1
	begin
		CREATE TABLE SN_EVENT_HIST (
			SN_EVENT_HIST_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
			SN_EVENT_PK NUMERIC(10, 0) NOT NULL,
			EVENT_TYPE NVARCHAR(50) NOT NULL,
 			"DESCRIPTION" NVARCHAR(255),
			R_STATUS NVARCHAR(1) NOT NULL DEFAULT 'A',
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			CASCADE_EVENT NVARCHAR(1) NOT NULL DEFAULT 'F',
			INCR_INTERVAL_ITEMS NVARCHAR(1) NOT NULL DEFAULT 'F',
			INCR_INT_ITEM_HOURS NVARCHAR(1) NOT NULL DEFAULT 'F',
			INCR_INT_ITEM_USE NVARCHAR(1) NOT NULL DEFAULT 'F',
			RESET_INTERVAL_ITEMS NVARCHAR(1) NOT NULL DEFAULT 'F',
			RESET_INT_ITEM_HOURS NVARCHAR(1) NOT NULL DEFAULT 'F',
			RESET_INT_ITEM_USE NVARCHAR(1) NOT NULL DEFAULT 'F',
			INCR_USE_SEG_ADV_INTERVAL NVARCHAR(1) NOT NULL DEFAULT 'F',
			INCR_USE_SEG_RESET_INTERVAL NVARCHAR(1) NOT NULL DEFAULT 'F',
			INCR_HOURS_SEG_ADV_INTERVAL NVARCHAR(1) NOT NULL DEFAULT 'F',
			INCR_HOURS_SEG_RESET_INTERVAL NVARCHAR(1) NOT NULL DEFAULT 'F',
			WHO_MODIFIED NVARCHAR(8) NOT NULL,
			DATE_MODIFIED DATETIME NOT NULL,
			REVISION NUMERIC(10, 0) NOT NULL,
			UI_CONFIG_WIDTH NUMERIC(10, 0),
			UI_CONFIG_HEIGHT NUMERIC(10, 0),
			CONSTRAINT SN_EVENT_HIST_PK PRIMARY KEY (SN_EVENT_HIST_PK)
		);
	end;

	set @ex = dbo.indexExists('SN_EVENT_HIST', 'SN_EVENT_HIST001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX "SN_EVENT_HIST001" ON SN_EVENT_HIST (EVENT_TYPE, BUSINESS_UNIT, REVISION);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go