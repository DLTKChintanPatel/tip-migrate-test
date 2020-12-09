/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/23/2020
      issue: TQ-1954
       desc:  Adding MRP_ROUTE_REV and ALTERNATE column in SN_SPEC_INSTRUCTIONS entity
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200129b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
	
	set @ex = dbo.columnExists('SN_SPEC_INSTRUCTIONS', 'MRP_ROUTE_REV');
	if @ex < 1
	begin
		ALTER TABLE SN_SPEC_INSTRUCTIONS ADD MRP_ROUTE_REV varchar(6) NULL;	
	end;
	
	set @ex = dbo.columnExists('SN_SPEC_INSTRUCTIONS', 'ALTERNATE');
	if @ex < 1
	begin
		ALTER TABLE SN_SPEC_INSTRUCTIONS ADD ALTERNATE varchar(10) NULL;	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go