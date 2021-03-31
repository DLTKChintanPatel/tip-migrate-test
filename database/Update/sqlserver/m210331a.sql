/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Chintan
       date: 03/31/2021
   versions: 10.0.0.16
      issue: TWJ-2087
       desc: New database field in RI_RECORD, RI_RECORD_AUDIT, G_ITEM_MASTER and RI_SETUP table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210331a'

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
	
	
	set @ex = dbo.columnExists('RI_RECORD', 'LOCATION_ACCEPT');
	if @ex < 1
	begin
		ALTER TABLE RI_RECORD ADD LOCATION_ACCEPT nvarchar(60);
	end;

	set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'LOCATION_ACCEPT');
	if @ex < 1
	begin
		ALTER TABLE RI_RECORD_AUDIT ADD LOCATION_ACCEPT nvarchar(60);
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER', 'DFLT_LOCATION_ACCEPT');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER ADD DFLT_LOCATION_ACCEPT nvarchar(60);
	end;

	set @ex = dbo.columnExists('RI_SETUP', 'LOCATION_ACCEPT_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD LOCATION_ACCEPT_VALIDATE nvarchar(1) NOT NULL DEFAULT 'O';
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go