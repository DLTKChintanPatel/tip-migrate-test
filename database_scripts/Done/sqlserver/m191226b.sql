/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/22/2019
      issue: 1587
       desc: N/A
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191226b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'SUPPRESS_MAT_ALLOC_TO_HOST');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD SUPPRESS_MAT_ALLOC_TO_HOST NVARCHAR(1) DEFAULT 'F';	
	end;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191226b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE IM_MATERIAL_ALLOCATION SET SUPPRESS_MAT_ALLOC_TO_HOST = 'F' WHERE SUPPRESS_MAT_ALLOC_TO_HOST IS NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go