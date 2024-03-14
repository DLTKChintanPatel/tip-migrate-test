/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: mwi
       date: 04/05/2023
   versions: 10.0.0.17
      issue: TWJ-8671
       desc: Add new fields SUPPRESS_HOST_DEALLOCATION and REASON_CODE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230515b'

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
    set @ex = dbo.columnExists('TCM_ALLOC_STAT', 'SUPPRESS_HOST_DEALLOCATION');
	if @ex < 1
	begin
      ALTER TABLE TCM_ALLOC_STAT ADD SUPPRESS_HOST_DEALLOCATION nvarchar(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;  
	
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'REASON_CODE');
	if @ex < 1
	begin
      ALTER TABLE IM_MATERIAL_ALLOCATION ADD REASON_CODE nvarchar(100);
	end;  

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
