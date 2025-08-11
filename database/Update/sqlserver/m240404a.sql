/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Noah Ratzburg
       date: 04/04/2024
   versions: WEB
      issue: 
       desc: 
 New Fields: SCREEN_NAME
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm240404a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.7';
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
	IF COL_LENGTH('RI_CUSTOM_DATA','SCREEN_NAME') IS NULL ALTER TABLE RI_CUSTOM_DATA ADD SCREEN_NAME nvarchar(80);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go