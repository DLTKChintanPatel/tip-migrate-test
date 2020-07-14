/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 07/14/2020
   versions: 10.0.0.14
      issue: TWJ-216
       desc: Add APPLIES_TO_TC and APPLIES_TO_MFG_PLAN fields to G_OPERATION
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200714d.sql'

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

	set @ex = dbo.columnExists('G_OPERATION', 'APPLIES_TO_TC');
	if @ex < 1
	begin
    ALTER TABLE G_OPERATION ADD APPLIES_TO_TC NVARCHAR(1) NOT NULL DEFAULT 'F'
	end;

	set @ex = dbo.columnExists('G_OPERATION', 'APPLIES_TO_MFG_PLAN');
	if @ex < 1
	begin
    ALTER TABLE G_OPERATION ADD APPLIES_TO_MFG_PLAN NVARCHAR(1) NOT NULL DEFAULT 'F' ;
	end;

	set @ex = dbo.columnExists('G_OPERATION_HIST', 'APPLIES_TO_TC');
	if @ex < 1
	begin
    ALTER TABLE G_OPERATION_HIST ADD APPLIES_TO_TC NVARCHAR(1) NOT NULL DEFAULT 'F'
	end;

	set @ex = dbo.columnExists('G_OPERATION_HIST', 'APPLIES_TO_MFG_PLAN');
	if @ex < 1
	begin
    ALTER TABLE G_OPERATION_HIST ADD APPLIES_TO_MFG_PLAN NVARCHAR(1) NOT NULL DEFAULT 'F' ;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go