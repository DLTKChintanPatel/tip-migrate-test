/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/30/2020
   versions: 10.0.0.12
      issue: TQ-2521
       desc: Adding Cure Step Order and Cure Sub Step Order to SN LOWER LEVEL EXT table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200430b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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

	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'CURE_STEP_ORDER');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD CURE_STEP_ORDER NUMERIC (10,0);
	end;
	
	set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'CURE_SUB_STEP_ORDER');
	if @ex < 1
	begin
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD CURE_SUB_STEP_ORDER NUMERIC (10,0);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go