/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/28/2019
   versions: WEB
      issue: TCM Bug Fix
       desc: Increase the length for description fields
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190628a'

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
    IF COL_LENGTH('TCM_INV_STAT','DESCRIPTION') IS NOT NULL
      ALTER TABLE TCM_INV_STAT ALTER COLUMN DESCRIPTION NVARCHAR(80) NULL;
    
    IF COL_LENGTH('TCM_ALLOC_STAT','DESCRIPTION') IS NOT NULL
      ALTER TABLE TCM_ALLOC_STAT ALTER COLUMN DESCRIPTION NVARCHAR(80) NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
