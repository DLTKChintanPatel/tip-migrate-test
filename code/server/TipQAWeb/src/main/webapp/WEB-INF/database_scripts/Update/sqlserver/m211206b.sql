/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: 10.0.0.16
      issue: TWJ-6284
       desc: Add BLD_INVT_ABBRV, BLD_PROJ_ABBRV, SASY_INVT_ABBRV, RM_INVT_ABBRV, CS_INVT_ABBRV in SN_LOWER_LEVEL_EXT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211206b'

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
	
	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'BLD_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD BLD_INVT_ABBRV NVARCHAR(20) NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'BLD_PROJ_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD BLD_PROJ_ABBRV NVARCHAR(6) NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'SASY_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD SASY_INVT_ABBRV NVARCHAR(20) NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'RM_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD RM_INVT_ABBRV NVARCHAR(20) NULL;
	end;
	
	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'CS_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD CS_INVT_ABBRV NVARCHAR(20) NULL;
	end;

	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go