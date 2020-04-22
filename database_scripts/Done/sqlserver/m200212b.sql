/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: rjw
       date: 02/06/2020
    versions: 7.10.13
      issue: 39311
       desc: Add option to store Attachments to the file system
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200212b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	
	set @ex = dbo.columnExists('G_SETUP', 'STORE_ATTACHMENTS_TO_FILE');
    if @ex < 1
    begin
      ALTER TABLE G_SETUP ADD STORE_ATTACHMENTS_TO_FILE nvarchar(1);
    end;

    set @ex = dbo.columnExists('G_SETUP', 'FILE_STORAGE_PATH');
    if @ex < 1
    begin
      ALTER TABLE G_SETUP ADD FILE_STORAGE_PATH nvarchar(255);
    end;
  
end
go


DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200212b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE G_SETUP set STORE_ATTACHMENTS_TO_FILE = 'F' where STORE_ATTACHMENTS_TO_FILE is null;
    ALTER TABLE G_SETUP ALTER COLUMN STORE_ATTACHMENTS_TO_FILE nvarchar(1) NOT NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go




