/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 09/15/2023
    versions: 
       issue: 1937410
       desc: This script will be be used to increase the ITEM_VALUE field to support up to 50 chars in G_PLAN_APPR table.
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230915a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
    set @ex = dbo.columnExists('G_PLAN_APPR','ITEM_VALUE');
    if @ex = 1
    begin
        ALTER TABLE G_PLAN_APPR ALTER COLUMN ITEM_VALUE NVARCHAR(50) NOT NULL;
    end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go