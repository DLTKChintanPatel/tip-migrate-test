/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 01/20/2022
    versions: 10.0.0.16
      issue: TWJ-7207
       desc: Change length from 25 to 50 for PT_AREAS_OF_IMP column in RSK_TASK_PLAN_HIST tables
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220120b'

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
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'PT_AREAS_OF_IMP');
	if @ex > 0
	begin
		Alter table RSK_TASK_PLAN_HIST alter column PT_AREAS_OF_IMP nvarchar(50);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go