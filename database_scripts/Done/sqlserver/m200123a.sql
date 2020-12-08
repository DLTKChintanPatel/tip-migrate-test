/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Dhaivat
       date: 01/21/2020
    versions: 10.0.0.10
      issue: 37828
       desc: Add new columns in GT_TYPE and GT_STATUS tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200123a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
	set @ex = dbo.columnExists('GT_TYPE', 'MANAGE_CALIB_BY_STATUS');
	if @ex < 1
	begin
		ALTER TABLE GT_TYPE ADD MANAGE_CALIB_BY_STATUS NVARCHAR(1) DEFAULT 'N';	
	end;
	set @ex = dbo.columnExists('GT_TYPE_HIST', 'MANAGE_CALIB_BY_STATUS');
	if @ex < 1
	begin
		ALTER TABLE GT_TYPE_HIST ADD MANAGE_CALIB_BY_STATUS NVARCHAR(1) DEFAULT 'N';	
	end;
	set @ex = dbo.columnExists('GT_STATUS', 'PREVENT_CALIB');
	if @ex < 1
	begin
		ALTER TABLE GT_STATUS Add PREVENT_CALIB NVARCHAR(1) DEFAULT 'F';	
	end;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200123a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE GT_TYPE SET MANAGE_CALIB_BY_STATUS = 'N' WHERE MANAGE_CALIB_BY_STATUS IS NULL;
	UPDATE GT_TYPE_HIST SET MANAGE_CALIB_BY_STATUS = 'N' WHERE MANAGE_CALIB_BY_STATUS IS NULL;
	UPDATE GT_STATUS SET PREVENT_CALIB = 'F' WHERE PREVENT_CALIB IS NULL;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
