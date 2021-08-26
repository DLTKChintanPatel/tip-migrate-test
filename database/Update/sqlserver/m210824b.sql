/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/24/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add WHO_MODIFIED and DATE_MODIFIED to FME_TYPE_CA_TYPE_REL and FME_TYPE_RPT_TYPE_REL tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210824b'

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

	set @ex = dbo.columnExists('FME_TYPE_CA_TYPE_REL', 'DATE_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE FME_TYPE_CA_TYPE_REL ADD DATE_MODIFIED DATETIME;
	end;

	set @ex = dbo.columnExists('FME_TYPE_CA_TYPE_REL', 'WHO_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE FME_TYPE_CA_TYPE_REL ADD WHO_MODIFIED NVARCHAR(8);
	end;
	
	set @ex = dbo.columnExists('FME_TYPE_RPT_TYPE_REL', 'DATE_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE FME_TYPE_RPT_TYPE_REL ADD DATE_MODIFIED DATETIME;
	end;

	set @ex = dbo.columnExists('FME_TYPE_RPT_TYPE_REL', 'WHO_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE FME_TYPE_RPT_TYPE_REL ADD WHO_MODIFIED NVARCHAR(8);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go