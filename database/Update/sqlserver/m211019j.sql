/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/19/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Add SN_LOG_EVENT_SUMMARY_HIST Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211019j'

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

	set @ex = dbo.tableExists('SN_LOG_EVENT_SUMMARY_HIST');
	if @ex < 1
	begin

        CREATE TABLE SN_LOG_EVENT_SUMMARY_HIST (
			PART_NUMBER nvarchar(50) NOT NULL,
			SERIAL_NUMBER nvarchar(40) NOT NULL,
			CURRENT_INTERVAL_HOURS numeric(10, 0) NOT NULL,
			TOTAL_INTERVAL_HOURS numeric(10, 0) NOT NULL,
			CURRENT_INTERVAL_USE numeric(10, 0) NOT NULL,
			TOTAL_INTERVAL_USE numeric(10, 0) NOT NULL,
			R_STATUS nvarchar(1) NOT NULL DEFAULT ('A'),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			WHO_MODIFIED nvarchar(8) NOT NULL,
			DATE_MODIFIED datetime NOT NULL,
			REVISION numeric(10, 0) NOT NULL,
			SN_LOG_EVENT_SUMMARY_PK numeric(10, 0) NOT NULL,
            SN_LOG_EVENT_SUMMARY_HIST_PK numeric(10, 0) NOT NULL IDENTITY(1,1),
            CONSTRAINT SN_LOG_EVENT_SUMMARY_HIST_PK PRIMARY KEY (SN_LOG_EVENT_SUMMARY_HIST_PK)
        );
	end;
	
	set @ex = dbo.indexExists('SN_LOG_EVENT_SUMMARY_HIST', 'SN_LOG_EVENT_SUMMARY_HIST001');
	if @ex < 1
	begin
		CREATE INDEX SN_LOG_EVENT_SUMMARY_HIST001 ON SN_LOG_EVENT_SUMMARY_HIST (PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, REVISION);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go