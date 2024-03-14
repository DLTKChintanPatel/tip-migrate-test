/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/19/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Add SN_LOG_EVENT_HIST Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211019h'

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

	set @ex = dbo.tableExists('SN_LOG_EVENT_HIST');
	if @ex < 1
	begin

        CREATE TABLE SN_LOG_EVENT_HIST (
            UUID nvarchar(36) NOT NULL,
			PART_NUMBER nvarchar(50) NOT NULL,
			SERIAL_NUMBER nvarchar(40) NOT NULL,
			WORK_ORDER nvarchar(50),
			EVENT_TYPE nvarchar(50) NOT NULL,
			EVENT_REVISION numeric(10, 0) NOT NULL,
			EVENT_DATE datetime NOT NULL,
			INTERVAL_ITEM_HOURS numeric(10, 0) NOT NULL,
			INCR_INTERVAL_ITEM_USE nvarchar(1) NOT NULL DEFAULT ('F'),
			COMMENTS_MTSN numeric(10, 0),
			ATTACHMENT_GRP numeric(10, 0) NOT NULL DEFAULT (0),
			R_STATUS nvarchar(1) NOT NULL DEFAULT ('A'),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			WHO_MODIFIED nvarchar(8) NOT NULL,
			DATE_MODIFIED datetime NOT NULL,
			REVISION numeric(10, 0) NOT NULL,
            SN_LOG_EVENT_PK numeric(10,0) NOT NULL,
            SN_LOG_EVENT_HIST_PK numeric(10,0) NOT NULL IDENTITY(1,1),
            CONSTRAINT SN_LOG_EVENT_HIST_PK PRIMARY KEY (SN_LOG_EVENT_HIST_PK)
        );
	end;
	
	set @ex = dbo.indexExists('SN_LOG_EVENT_HIST', 'SN_LOG_EVENT_HIST001');
	if @ex < 1
	begin
		CREATE INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_HIST (PART_NUMBER, SERIAL_NUMBER, WORK_ORDER, EVENT_TYPE, BUSINESS_UNIT);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go