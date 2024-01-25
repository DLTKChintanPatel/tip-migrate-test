/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/24/2020
   versions: 10.0.0.11
      issue: TQ-1629
       desc: Modifying stage table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200324d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
    set @ex = dbo.columnExists('STG_GAGE_MASTER', 'GT_MASTER_MTSN');
    if @ex = 1
    begin
        ALTER TABLE STG_GAGE_MASTER DROP COLUMN  GT_MASTER_MTSN;
    end;
   
   	set @ex = dbo.columnExists('STG_GAGE_MASTER', 'GT_MASTER_TEXT');
    if @ex < 1
    begin
        ALTER TABLE STG_GAGE_MASTER ADD GT_MASTER_TEXT NVARCHAR(MAX);
    end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


