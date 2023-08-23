/*
    Dev_Sql Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
    date: 08/22/2023
    versions: 10.0.0.17
    issue: 1914402
    desc: Add USE_AM_TYPE_PASS_FAIL_CODE_REL to AM_TYPE_EXT.
*/



DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230822a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	set @ex = dbo.columnExists('AM_TYPE_EXT', 'USE_AM_TYPE_PASS_FAIL_CODE_REL');
	if @ex < 1
	begin
		ALTER TABLE AM_TYPE_EXT ADD USE_AM_TYPE_PASS_FAIL_CODE_REL NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go