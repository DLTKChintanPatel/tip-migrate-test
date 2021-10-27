/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/27/2021
   versions: 10.0.0.16
      issue: TWJ-6186
       desc: Increase length of PT_AREAS_OF_IMP for table RSK_TASK_PLAN
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211027a'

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
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'PT_AREAS_OF_IMP');
	if @ex = 1
	begin
		ALTER TABLE RSK_TASK_PLAN ALTER COLUMN PT_AREAS_OF_IMP NVARCHAR(50);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
