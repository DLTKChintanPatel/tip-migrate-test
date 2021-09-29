/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-5846
       desc: Add column USING_CA_TRACE to the CM_TYPE and CM_TYPE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210924a'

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
	
	set @ex = dbo.columnExists('CM_TYPE', 'USING_CA_TRACE');
	if @ex < 1
	begin
		ALTER TABLE CM_TYPE ADD USING_CA_TRACE NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('CM_TYPE_HIST', 'USING_CA_TRACE');
	if @ex < 1
	begin
		ALTER TABLE CM_TYPE_HIST ADD USING_CA_TRACE NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go