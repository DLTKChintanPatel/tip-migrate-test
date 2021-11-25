/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-6084
       desc: Add MAT_HANDLING_LIFE_EXP_DATE and REM_HANDLING_LIFE_MIN_CURE in IM_MATERIAL_ALLOCATION
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211124e'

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
	
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'MAT_HANDLING_LIFE_EXP_DATE');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD MAT_HANDLING_LIFE_EXP_DATE DATETIME NULL;
	end;
	
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'REM_HANDLING_LIFE_MIN_CURE');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD REM_HANDLING_LIFE_MIN_CURE NUMERIC(10,0) NULL;
	end;
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
