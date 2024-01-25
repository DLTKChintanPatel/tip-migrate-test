/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: WEB
      issue: TWJ-637
       desc: Add COMMENTS_MTSN column to GT_INVENTORY_TRANS table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211206a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
    
  set @ex = dbo.tableExists('GT_INVENTORY_TRANS');
  if @ex > 0
  begin
    set @ex = dbo.columnExists('GT_INVENTORY_TRANS', 'COMMENTS_MTSN');
    if @ex < 1
    begin
      ALTER TABLE GT_INVENTORY_TRANS ADD COMMENTS_MTSN NUMERIC(10, 0) NULL;
    end;
  end
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
