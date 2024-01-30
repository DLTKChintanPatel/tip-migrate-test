/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 10/15/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Update tables SN_EVENT_PART_NUMBER_REL and SN_EVENT_SEGMENT_REL and indices SN_EVENT_PART_NUMBER_REL001 and SN_EVENT_SEGMENT_REL001
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211015a'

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


	set @ex = dbo.tableExists('SN_EVENT_PART_NUMBER_REL');
	if @ex > 0
	begin
		set @ex = dbo.columnExists('SN_EVENT_PART_NUMBER_REL', 'REVISION');
		if @ex < 1
		begin
	    	ALTER TABLE SN_EVENT_PART_NUMBER_REL ADD REVISION NUMERIC(10,0) NOT NULL DEFAULT (0) WITH VALUES;
		end
	end;

	set @ex = dbo.indexExists('SN_EVENT_PART_NUMBER_REL', 'SN_EVENT_PART_NUMBER_REL001');
	if @ex > 0
	begin
	    DROP INDEX SN_EVENT_PART_NUMBER_REL001 ON SN_EVENT_PART_NUMBER_REL;
	end;

	set @ex = dbo.indexExists('SN_EVENT_PART_NUMBER_REL', 'SN_EVENT_PART_NUMBER_REL001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX SN_EVENT_PART_NUMBER_REL001 ON SN_EVENT_PART_NUMBER_REL (EVENT_TYPE, BUSINESS_UNIT, PART_NUMBER, ORIG_BUSINESS_UNIT, REVISION);
	end;

	set @ex = dbo.tableExists('SN_EVENT_SEGMENT_REL');
	if @ex > 0
	begin
		set @ex = dbo.columnExists('SN_EVENT_SEGMENT_REL', 'REVISION');
		if @ex < 1
		begin
			ALTER TABLE SN_EVENT_SEGMENT_REL ADD REVISION NUMERIC(10,0) NOT NULL DEFAULT (0) WITH VALUES;
		end;
	end;

	set @ex = dbo.indexExists('SN_EVENT_SEGMENT_REL', 'SN_EVENT_SEGMENT_REL001');
	if @ex > 0
	begin
	    DROP INDEX SN_EVENT_SEGMENT_REL001 ON SN_EVENT_SEGMENT_REL;
	end;

	set @ex = dbo.indexExists('SN_EVENT_SEGMENT_REL', 'SN_EVENT_SEGMENT_REL001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX SN_EVENT_SEGMENT_REL001 ON SN_EVENT_SEGMENT_REL (EVENT_TYPE, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT, REVISION);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go