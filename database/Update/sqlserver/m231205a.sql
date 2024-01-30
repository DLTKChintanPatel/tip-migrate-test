/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/05/2023
   versions: 10.18
      issue: 1991709
      desc: Add new column SUPP_HOST_ORDER_FOR_WIP, SUPP_HOST_ORDER_FOR_COMPLETED in G_BUSINESS_UNIT_EXT table
*/

DECLARE @filename varchar(10)
select @filename = 'm231205a'
DECLARE @res int

DECLARE @ex int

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
	SET @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SUPP_HOST_ORDER_FOR_WIP');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SUPP_HOST_ORDER_FOR_WIP  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;
	
	SET @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SUPP_HOST_ORDER_FOR_COMPLETED');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SUPP_HOST_ORDER_FOR_COMPLETED  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go