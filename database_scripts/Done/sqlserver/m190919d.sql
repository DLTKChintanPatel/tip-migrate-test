/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/19/2019
    versions: WEB
      issue: 
       desc: Add Supplier to TCM
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190919d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.05';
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
	set @ex = dbo.columnExists('TCM_INVENTORY', 'SUPPLIER');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY ADD SUPPLIER NVARCHAR(30);	
	end;
    set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'SUPPLIER');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY_HIST ADD SUPPLIER NVARCHAR(30);	
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
