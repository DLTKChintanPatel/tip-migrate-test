/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/08/2020
   versions: 10.0.0.12
      issue: TQ-2296
       desc: Change unique index of SFE_WORK_ORDER_PRIORITY table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200508a'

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

	set @ex = dbo.indexExists('SFE_WORK_ORDER_PRIORITY', 'SFE_WORK_ORDER_PRIORITY001');
	if @ex > 0
	begin
	    drop index SFE_WORK_ORDER_PRIORITY.SFE_WORK_ORDER_PRIORITY001;
	end;
	
	set @ex = dbo.indexExists('SFE_WORK_ORDER_PRIORITY', 'SFE_WORK_ORDER_PRIORITY001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX SFE_WORK_ORDER_PRIORITY001 ON SFE_WORK_ORDER_PRIORITY (PRIORITY, BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go