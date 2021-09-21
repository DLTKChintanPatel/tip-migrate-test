/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/21/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Create new table SN_EVENT_SEGMENT_REL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210921a'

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


	set @ex = dbo.tableExists('SN_EVENT_SEGMENT_REL');
	if @ex < 1
	begin
		CREATE TABLE SN_EVENT_SEGMENT_REL (
			SN_EVENT_SEGMENT_REL_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
			EVENT_TYPE NVARCHAR(50) NOT NULL,
 			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			ELEMENT_ID NUMERIC(10,0) NOT NULL,
 			ORIG_BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			R_STATUS NVARCHAR(1) NOT NULL DEFAULT 'A',
			WHO_MODIFIED NVARCHAR(8) NOT NULL,
			DATE_MODIFIED DATETIME NOT NULL,
			APPLIES_TO_EVENT NVARCHAR(1) NOT NULL DEFAULT 'T',
			CONSTRAINT SN_EVENT_SEGMENT_REL_PK PRIMARY KEY (SN_EVENT_SEGMENT_REL_PK)
		);
	end;

	set @ex = dbo.indexExists('SN_EVENT_SEGMENT_REL', 'SN_EVENT_SEGMENT_REL001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX "SN_EVENT_SEGMENT_REL001" ON SN_EVENT_SEGMENT_REL (EVENT_TYPE, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go