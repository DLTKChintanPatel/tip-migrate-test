/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/22/2019
   versions: WEB
      issue: 
       desc: Add new parameter for SN_SETUP_EXT
 New Fields: ENABLE_LOWER_TRACE_CONF_EMAIL
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190625g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  IF COL_LENGTH('SN_SETUP_EXT','ENABLE_LOWER_TRACE_CONF_EMAIL') IS NULL
    ALTER TABLE SN_SETUP_EXT ADD ENABLE_LOWER_TRACE_CONF_EMAIL nvarchar(1) DEFAULT('F') NOT NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
