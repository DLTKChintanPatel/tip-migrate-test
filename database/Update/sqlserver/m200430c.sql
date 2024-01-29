/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/30/2020
   versions: 10.0.0.12
      issue: TQ-2520
       desc: Adding SN Lower Level PK to IM MATERIAL ALLOCATION table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200430c'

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

	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'SN_LOWER_LEVEL_PK');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD SN_LOWER_LEVEL_PK NUMERIC (10,0);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go