/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/30/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: SHELF_LIFE_EXPIRE_VALIDATE, SHELF_LIFE_WIP_EXPIRE_VALIDATE, SHELF_LIFE_EXPIRATION, SHELF_LIFE_WIP_EXPIRATION
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190613e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	set @ex = dbo.columnExists('SN_SETUP_EXT', 'SHELF_LIFE_EXPIRE_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE SN_SETUP_EXT ADD SHELF_LIFE_EXPIRE_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;	
	end;
	set @ex = dbo.columnExists('SN_SETUP_EXT', 'SHELF_LIFE_WIP_EXPIRE_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE SN_SETUP_EXT ADD SHELF_LIFE_WIP_EXPIRE_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;	
	end;
	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'SHELF_LIFE_EXPIRATION');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD SHELF_LIFE_EXPIRATION datetime;	
	end;
	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'SHELF_LIFE_WIP_EXPIRATION');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD SHELF_LIFE_WIP_EXPIRATION datetime;	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
