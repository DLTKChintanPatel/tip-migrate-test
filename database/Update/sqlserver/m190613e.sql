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
  IF COL_LENGTH('SN_SETUP_EXT','SHELF_LIFE_EXPIRE_VALIDATE') IS NULL
    ALTER TABLE SN_SETUP_EXT ADD SHELF_LIFE_EXPIRE_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
  IF COL_LENGTH('SN_SETUP_EXT','SHELF_LIFE_WIP_EXPIRE_VALIDATE') IS NULL
    ALTER TABLE SN_SETUP_EXT ADD SHELF_LIFE_WIP_EXPIRE_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
  IF COL_LENGTH('SN_LOWER_LEVEL_EXT','SHELF_LIFE_EXPIRATION') IS NULL
    ALTER TABLE SN_LOWER_LEVEL_EXT ADD SHELF_LIFE_EXPIRATION datetime;
  IF COL_LENGTH('SN_LOWER_LEVEL_EXT','SHELF_LIFE_WIP_EXPIRATION') IS NULL
    ALTER TABLE SN_LOWER_LEVEL_EXT ADD SHELF_LIFE_WIP_EXPIRATION datetime;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
