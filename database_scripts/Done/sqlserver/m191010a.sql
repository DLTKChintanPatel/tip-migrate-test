/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/10/2019
   versions: 10.0.0.06
      issue: TQ-1152
       desc: Add STEP_ORDER column to STG_BOM_LOWER table. 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191010a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	set @ex = dbo.columnExists('STG_BOM_LOWER', 'STEP_ORDER');
	if @ex < 1
	begin
		ALTER TABLE STG_BOM_LOWER ADD STEP_ORDER NUMERIC(10, 0);	
	end;
	
	execute update_end_step @p_update_filename = @filename;
end
go