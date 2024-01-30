/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/20/2020
   versions: 10.0.0.15
      issue: TWJ-2018
       desc: Update SN_UPPER_LEVEL to include INVENTORY_ITEM_NUMBER
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201120a'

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

    set @res = dbo.columnExists('SN_UPPER_LEVEL', 'INVENTORY_ITEM_NUMBER');
    if @res < 1
    begin
        ALTER TABLE SN_UPPER_LEVEL ADD INVENTORY_ITEM_NUMBER NVARCHAR(60) NULL;
    end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
