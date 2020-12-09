/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/10/2019
   versions: 
      issue: TQ-691
       desc: Add new field in STG_WORK_ORDER and G_WORK_ORDERS
 New Fields: COMPLETION_SUBINVENTORY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190917a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'COMPLETION_SUBINVENTORY');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD COMPLETION_SUBINVENTORY NVARCHAR(10);	
	end;
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'COMPLETION_SUBINVENTORY');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD COMPLETION_SUBINVENTORY NVARCHAR(10);	
	end;
    

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
