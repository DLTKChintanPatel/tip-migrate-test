/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 09/23/2025
   versions: 10.19.6
   issue: TFS-2421205
   desc: Add EVAL_WO_COMP_FAIL_AS_EXCEPT column in SN_SETUP_EXT table
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm250923a'

    execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.6';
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

    set @ex = dbo.columnExists('SN_SETUP_EXT', 'EVAL_WO_COMP_FAIL_AS_EXCEPT');
	if @ex < 1
	begin
	  ALTER TABLE SN_SETUP_EXT ADD EVAL_WO_COMP_FAIL_AS_EXCEPT NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go