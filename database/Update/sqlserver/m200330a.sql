/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/30/2020
   versions: 10.0.0.11
      issue: Ontime 40303
       desc: Renaming identity column of STG_GT_CAL_RECORD
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200330a'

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
	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'STG_GT_CAL_RECORD_PK');
    if @ex = 1
    begin
        EXEC sp_rename 'STG_GT_CAL_RECORD.STG_GT_CAL_RECORD_PK', 'STG_GT_CAL_RECORD_ID', 'COLUMN';
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


