/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/18/2020
   versions: 10.0.0.15
      issue: TWJ-2055
       desc: Added STOCK_ROOM and GTYPE in TCM_SETUP table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201118a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	

	
	set @ex = dbo.columnExists('TCM_SETUP', 'STOCK_ROOM');
	if @ex < 1
	begin
		ALTER TABLE TCM_SETUP ADD STOCK_ROOM nvarchar(2);
	end;
	
	set @ex = dbo.columnExists('TCM_SETUP', 'GTYPE');
	if @ex < 1
	begin
		ALTER TABLE TCM_SETUP ADD GTYPE nvarchar(4);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go