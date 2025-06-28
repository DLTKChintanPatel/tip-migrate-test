/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Chintan
       date: 07/06/2022
   versions: 10.0.0.17
      issue: TWJ-8202
       desc: Add USE_ASSET_STOCK_LOC_REL to GT_MASTER_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm220706a'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	set @ex = dbo.columnExists('GT_MASTER_HIST', 'USE_ASSET_STOCK_LOC_REL');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER_HIST ADD USE_ASSET_STOCK_LOC_REL NVARCHAR(1) DEFAULT 'F';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
