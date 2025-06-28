/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/01/2023
   versions: 10.18
      issue: 2025910
       desc: Adding 'REQUIRE_TOOL_CLASS' column into 'GT_TYPE' and 'GT_TYPE_HIST' table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231101d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	set @ex = dbo.columnExists('GT_TYPE', 'REQUIRE_TOOL_CLASS');
	if @ex < 1
	begin
	  ALTER TABLE GT_TYPE ADD REQUIRE_TOOL_CLASS NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('GT_TYPE_HIST', 'REQUIRE_TOOL_CLASS');
	if @ex < 1
	begin
	  ALTER TABLE GT_TYPE_HIST ADD REQUIRE_TOOL_CLASS NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
				

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go