/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/14/2022
   versions: 10.0.0.17
      issue: TWJ-7692
       desc: Add INITIAL_CONTAINER_QTY column to TCM_INVENTORY and TCM_INVENTORY_HIST
*/
​
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221014e'
​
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
	
	set @ex = dbo.columnExists('TCM_INVENTORY', 'INITIAL_CONTAINER_QTY');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY ADD INITIAL_CONTAINER_QTY NUMERIC(14, 4) DEFAULT 1 WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'INITIAL_CONTAINER_QTY');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY_HIST ADD INITIAL_CONTAINER_QTY NUMERIC(14, 4) DEFAULT 1 WITH VALUES;
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go