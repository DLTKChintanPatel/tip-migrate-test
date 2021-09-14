/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-5829
       desc: Add column APPLIES_TO_CM to the G_TASK_CODE and G_TASK_PLAN_TEMPLATE_UPPER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210913q'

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
	
	set @ex = dbo.columnExists('G_TASK_CODE', 'APPLIES_TO_CM');
	if @ex < 1
	begin
		ALTER TABLE G_TASK_CODE ADD APPLIES_TO_CM NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_TASK_PLAN_TEMPLATE_UPPER', 'APPLIES_TO_CM');
	if @ex < 1
	begin
		ALTER TABLE G_TASK_PLAN_TEMPLATE_UPPER ADD APPLIES_TO_CM NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go