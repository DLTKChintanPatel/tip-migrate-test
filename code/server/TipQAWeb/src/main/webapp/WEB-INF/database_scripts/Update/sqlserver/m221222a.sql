/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 12/22/2022
   versions: 10.0.0.17
   issue: TWJ-8457
   desc: Add column MFG_PCT_COMPLETE in G_WORK_ORDER_OPERATION_STEPS table
*/

DECLARE @filename varchar(10)
select @filename = 'm221222a'
DECLARE @res int

DECLARE @ex int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	SET @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'MFG_PCT_COMPLETE');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD MFG_PCT_COMPLETE NUMERIC(3,0) NULL DEFAULT 0 WITH VALUES;
	END;

	
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go