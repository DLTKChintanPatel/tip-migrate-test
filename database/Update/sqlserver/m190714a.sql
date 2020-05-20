/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/14/2019
    versions: WEB
      issue: 
       desc: Add TRACE_CODE to staging table for serial number interface
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190714a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  IF COL_LENGTH('STG_SERIAL_NUM','TRACE_CODE') IS NULL
    ALTER TABLE STG_SERIAL_NUM ADD TRACE_CODE NVARCHAR(60);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go