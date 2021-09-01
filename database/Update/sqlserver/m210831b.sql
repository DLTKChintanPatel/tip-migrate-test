/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/31/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: Adding RECEIVE_RSK_EMAIL to AC_IDS, AC_IDS_AUDIT, and STG_PERSONNEL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210831b'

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

	set @ex = dbo.columnExists('AC_IDS', 'RECEIVE_RSK_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS ADD RECEIVE_RSK_EMAIL nvarchar(1) default 'F' with values;
	end;

	set @ex = dbo.columnExists('AC_IDS_AUDIT', 'RECEIVE_RSK_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS_AUDIT ADD RECEIVE_RSK_EMAIL nvarchar(1) default 'F' with values;
	end;

	set @ex = dbo.columnExists('STG_PERSONNEL', 'RECEIVE_RSK_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE STG_PERSONNEL ADD RECEIVE_RSK_EMAIL nvarchar(1) default 'F' with values;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go