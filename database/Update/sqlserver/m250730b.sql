/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 07/30/2025
   versions: 10.19.5
      issue: Fix incorrect version in SQL_UPDATE table
       desc: Update version from '17.7' to '10.17.7' for m240404a script
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.5';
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
	
	-- Update incorrect version '17.7' to '10.17.7' for m240404a script
	UPDATE SQL_UPDATE 
	SET VERSION = '10.17.7'
	WHERE UPDATE_FILENAME = 'm240404a' 
	  AND VERSION = '17.7';
	
	PRINT 'Updated version from 17.7 to 10.17.7 for m240404a script';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go