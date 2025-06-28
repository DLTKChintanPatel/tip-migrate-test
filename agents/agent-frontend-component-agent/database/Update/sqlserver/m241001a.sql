/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/01/2024
   versions: 10.19
      issue: 2010853
       desc: Adding LOCK_PART_TYPE field to AC_ITEM_MASTER_UI_CONFIG table.
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm241001a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	set @ex = dbo.columnExists('AC_ITEM_MASTER_UI_CONFIG', 'LOCK_PART_TYPE');
	if @ex < 1
	begin
		ALTER TABLE AC_ITEM_MASTER_UI_CONFIG ADD LOCK_PART_TYPE NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  EXECUTE update_end_step @p_update_filename = @filename;
END;

GO

