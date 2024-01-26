/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Change type code name and size
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190805a'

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
		
  IF COL_LENGTH('DM_TYPE_EXT','TYPE_CODE') IS NOT NULL
    ALTER TABLE DM_TYPE_EXT DROP COLUMN TYPE_CODE;
	
  IF COL_LENGTH('DM_TYPE_EXT_HIST','TYPE_CODE') IS NOT NULL
    ALTER TABLE DM_TYPE_EXT_HIST DROP COLUMN TYPE_CODE;
	
  IF COL_LENGTH('DM_TYPE_EXT','DM_TYPE_CODE') IS NULL
    ALTER TABLE DM_TYPE_EXT ADD DM_TYPE_CODE NVARCHAR(30) NOT NULL;
	
  IF COL_LENGTH('DM_TYPE_EXT_HIST','DM_TYPE_CODE') IS NULL
    ALTER TABLE DM_TYPE_EXT_HIST ADD DM_TYPE_CODE NVARCHAR(30) NOT NULL;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go