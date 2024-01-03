/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 02/01/2024
   versions: 10.18
      issue: 2060892
       desc: Rename REM_HANDLING_LIFE_MIN_CURE to REM_STAGING_LIFE_MIN_CURE and adding REM_HANDLING_LIFE_MIN_CURE column in IM_MATERIAL_ALLOCATION table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm02012024a-ah-1'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	

	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'REM_STAGING_LIFE_MIN_CURE');
	if @ex < 1
	begin
		EXEC sp_rename 'IM_MATERIAL_ALLOCATION.REM_HANDLING_LIFE_MIN_CURE', 'REM_STAGING_LIFE_MIN_CURE', 'COLUMN';
	end;
	
	
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'REM_HANDLING_LIFE_MIN_CURE');
	if @ex < 1
	begin
	  ALTER TABLE IM_MATERIAL_ALLOCATION ADD REM_HANDLING_LIFE_MIN_CURE numeric(10, 0);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go