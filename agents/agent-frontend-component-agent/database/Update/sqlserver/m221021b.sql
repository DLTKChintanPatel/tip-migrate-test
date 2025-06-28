/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/21/2022
   versions: 10.0.0.17
      issue: TWJ-8118
       desc: Add column PARENT_INVENTORY_ITEM_NUMBER to the TCM_INVENTORY and
            TCM_INVENTORY_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221021b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	set @ex = dbo.columnExists('TCM_INVENTORY', 'PARENT_INVENTORY_ITEM_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY ADD PARENT_INVENTORY_ITEM_NUMBER NVARCHAR(101);
	end;

    set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'PARENT_INVENTORY_ITEM_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY_HIST ADD PARENT_INVENTORY_ITEM_NUMBER NVARCHAR(101);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go