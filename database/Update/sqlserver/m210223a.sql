/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/23/2021
   versions: 10.0.0.16
      issue: TWJ-3735
       desc: Adding new CHANGE_EVENT_PARENT_WORK_ORDER column to G_WORK_ORDERS table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210223a'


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
	
	set @res = dbo.columnExists('G_WORK_ORDERS', 'CHANGE_EVENT_PARENT_WORK_ORDER');
	if @res < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD CHANGE_EVENT_PARENT_WORK_ORDER nvarchar(50);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go