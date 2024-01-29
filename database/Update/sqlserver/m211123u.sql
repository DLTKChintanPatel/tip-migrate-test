/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/16/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index for G_PROJECT_ID_REL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123u'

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

  SET @ex = dbo.indexExists('G_PROJECT_ID_REL', 'GPROJECTIDREL002');
  IF @ex < 1
  BEGIN
	CREATE INDEX GPROJECTIDREL002 ON G_PROJECT_ID_REL (BUSINESS_UNIT, LOGINID);
  END;
  
  SET @ex = dbo.indexExists('G_PROJECT_ID_REL', 'GPROJECTIDREL003');
  IF @ex < 1
  BEGIN
	CREATE INDEX GPROJECTIDREL003 ON G_PROJECT_ID_REL (BUSINESS_UNIT, PROJECT);
  END;

    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go