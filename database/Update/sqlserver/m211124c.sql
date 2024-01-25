/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-6084
       desc: Add MAT_HANDLING_LIFE_MINUTES and MAT_HANDLING_LIFE_WARN_MINUTES in G_ITEM_MASTER_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211124c'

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
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'MAT_HANDLING_LIFE_MINUTES');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD MAT_HANDLING_LIFE_MINUTES NUMERIC(10,0) NULL;
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'MAT_HANDLING_LIFE_WARN_MINUTES');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD MAT_HANDLING_LIFE_WARN_MINUTES NUMERIC(10,0) NULL;
	end;
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
