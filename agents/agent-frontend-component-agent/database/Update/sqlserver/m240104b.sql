/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/04/2024
   versions: 10.18
   issue: 2060846
   desc: Add STORAGE_LIFE_DAYS, HANDLING_LIFE_MINUTES and HANDLING_LIFE_WARNING_MINUTES in G_ITEM_MASTER_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240104b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'STORAGE_LIFE_DAYS');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD STORAGE_LIFE_DAYS NUMERIC(10,0) DEFAULT 0 WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'HANDLING_LIFE_MINUTES');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD HANDLING_LIFE_MINUTES NUMERIC(10,0) NULL;
	end;

    set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'HANDLING_LIFE_WARNING_MINUTES');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD HANDLING_LIFE_WARNING_MINUTES NUMERIC(10,0) NULL;
	end;
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
