/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/17/2023
   versions: 10.0.0.17
      issue: TWJ-9552
       desc: Add new new Fields: ISSUED_QUANTITY , LOCATION to IM_MATERIAL_ALLOCATION table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm230517a'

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
	IF COL_LENGTH('IM_MATERIAL_ALLOCATION','ISSUED_QUANTITY') IS NULL
    ALTER TABLE IM_MATERIAL_ALLOCATION ADD ISSUED_QUANTITY NUMERIC(16, 6);
	
	IF COL_LENGTH('IM_MATERIAL_ALLOCATION','LOCATION') IS NULL
    ALTER TABLE IM_MATERIAL_ALLOCATION ADD LOCATION nvarchar(15);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
