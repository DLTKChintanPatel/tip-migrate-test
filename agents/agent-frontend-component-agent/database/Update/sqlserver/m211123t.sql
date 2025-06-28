/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/16/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index for G_SEC_TO_DM_TYPE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123t'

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

  SET @ex = dbo.indexExists('G_SEC_TO_DM_TYPE', 'G_SEC_TO_DM_TYPE02');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_SEC_TO_DM_TYPE02 ON G_SEC_TO_DM_TYPE (SECURITY_GROUP, BUSINESS_UNIT, DENY_VIEW_EDIT);
  END;

    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go