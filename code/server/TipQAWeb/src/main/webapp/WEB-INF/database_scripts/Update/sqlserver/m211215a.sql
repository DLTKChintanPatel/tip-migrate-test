/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: WEB
      issue: TWJ-2109
       desc: Update tables with default value before making them not null

*/

DECLARE @filename varchar(10)
DECLARE @deleteTable varchar(30)
DECLARE @deleteCol varchar(30)
DECLARE @cname varchar(30)
DECLARE @iname varchar(30)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211215a'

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


  set @ex = dbo.columnExists('CM_RECORD', 'REASON_CHANGE_MTSN');
  if @ex > 0
  begin
    UPDATE CM_RECORD SET REASON_CHANGE_MTSN = 0 WHERE REASON_CHANGE_MTSN IS NULL;
  end;

  set @ex = dbo.columnExists('CM_RECORD_HIST', 'REASON_CHANGE_MTSN');
  if @ex > 0
  begin
    UPDATE CM_RECORD_HIST SET REASON_CHANGE_MTSN = 0 WHERE REASON_CHANGE_MTSN IS NULL;
  end;

  set @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'LIFE_LIMITED');
  if @ex > 0
  begin
    UPDATE G_ITEM_MASTER_INT_CONTROL SET LIFE_LIMITED = 'F' WHERE LIFE_LIMITED IS NULL;
  end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go