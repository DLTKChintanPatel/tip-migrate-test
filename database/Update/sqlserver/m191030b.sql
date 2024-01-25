/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Rama
       date: 10/30/2019
    versions: 7.10.13
      issue: 37609, 37073
       desc: Add LIMIT_SPECIFIC_OPERATION_STEPS field in NC_TYPE and NC_TYPE_HIST table
	 Add  LIMIT_HOLD_OPERATIONS field in NC_PWADMIN table defaulting to False.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191030b'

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

	set @ex = dbo.columnExists('NC_TYPE', 'LIMIT_SPECIFIC_OPERATION_STEPS');
	if @ex < 1
	begin
	  ALTER TABLE NC_TYPE ADD LIMIT_SPECIFIC_OPERATION_STEPS NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_HIST', 'LIMIT_SPECIFIC_OPERATION_STEPS');
	if @ex < 1
	begin
	  ALTER TABLE NC_TYPE_HIST ADD LIMIT_SPECIFIC_OPERATION_STEPS NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('NC_PWADMIN', 'LIMIT_HOLD_OPERATIONS');
	if @ex < 1
	begin
	  ALTER TABLE NC_PWADMIN ADD LIMIT_HOLD_OPERATIONS NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
