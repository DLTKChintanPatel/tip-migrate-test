/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 03/09/2020
   versions: 7.10
      issue: 38940
       desc: Add new columns in IM_MATERIAL_ALLOCATION, TCM_TRANSACTION tables.
       
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200310b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'LIFE_LIMIT_EXP_DATE');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD LIFE_LIMIT_EXP_DATE datetime;
	end;
	
	set @ex = dbo.columnExists('TCM_TRANSACTION', 'LIFE_LIMIT_EXP_DATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_TRANSACTION ADD LIFE_LIMIT_EXP_DATE datetime;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
