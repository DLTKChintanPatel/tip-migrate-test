/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 06/19/2019
   versions: WEB
      issue: 
       desc: Rename column PROJECT_ID to HOST_PROJECT_ID 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190619b'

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

	IF COL_LENGTH('G_PROJECT','PROJECT_ID') IS NOT NULL
	 EXEC sp_rename 'G_PROJECT.PROJECT_ID', 'HOST_PROJECT_ID', 'COLUMN';
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190619b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
    IF COL_LENGTH('G_PROJECT','HOST_PROJECT_ID') IS NOT NULL
    ALTER TABLE G_PROJECT ALTER COLUMN HOST_PROJECT_ID numeric(10, 0) NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
