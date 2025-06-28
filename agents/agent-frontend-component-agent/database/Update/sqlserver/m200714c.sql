/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/14/2020
   versions: 10.0.0.14
      issue: TWJ-538
       desc: Add column MINIMUM_EXTENDED_COST and MAXIMUM_EXTENDED_COST in table NC_APPROVALS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200714c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.columnExists('NC_APPROVALS', 'MINIMUM_EXTENDED_COST');
	if @ex < 1
	begin
    ALTER TABLE NC_APPROVALS ADD MINIMUM_EXTENDED_COST numeric(32,4);
	end;

	set @ex = dbo.columnExists('NC_APPROVALS', 'MAXIMUM_EXTENDED_COST');
	if @ex < 1
	begin
    ALTER TABLE NC_APPROVALS ADD MAXIMUM_EXTENDED_COST numeric(32,4);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go