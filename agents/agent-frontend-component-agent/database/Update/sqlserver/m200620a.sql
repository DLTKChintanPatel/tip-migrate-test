/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: ENOSIS
   date: 06/19/2020
   versions: 10.0.0.13
   issue: TWJ-103
   desc: Change Column type of tool_num column in GT_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200620a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
    PRINT 'execute ' + @filename
    -- ----------------------------------------------------------------------
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------


	set @ex = dbo.columnExists('GT_CUSTOM_DATA', 'TOOL_NUM');
	if @ex > 0
	begin
		ALTER TABLE GT_CUSTOM_DATA ALTER COLUMN TOOL_NUM NVARCHAR(32) NOT NULL
	end;
      

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
