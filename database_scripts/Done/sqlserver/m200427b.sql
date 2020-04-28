/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/27/2020
   versions: 10.0.0.12
      issue: TQ-2345
       desc: Add REVISION_CHANGED column in sepcific instruction extension table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200427b'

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
	set @ex = dbo.columnExists('SN_SPEC_INSTRUCTIONS_EXT', 'RECORD_CHANGED');
    
	if @ex < 1
	begin
	  ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD RECORD_CHANGED nvarchar(1) DEFAULT 'F' NULL;
	end
end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200427b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE SN_SPEC_INSTRUCTIONS_EXT SET RECORD_CHANGED = 'F' WHERE RECORD_CHANGED IS NULL;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go