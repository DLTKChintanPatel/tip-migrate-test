/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211124l'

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


	
	  SET @ex = dbo.indexExists('DM_CUSTOM_DATA', 'DM_CUSTOM_DATA001');
	  IF @ex < 1
	  BEGIN
		 CREATE INDEX DM_CUSTOM_DATA001 ON DM_CUSTOM_DATA (BUSINESS_UNIT, DMSN, ELEMENT_ID, REVISION);
	  END;
	  
	  SET @ex = dbo.indexExists('CM_APPR', 'CM_APPR002');
	  IF @ex < 1
	  BEGIN
		 CREATE INDEX CM_APPR002 ON CM_APPR(BUSINESS_UNIT, CMSN);
	  END;
	  
	  SET @ex = dbo.indexExists('FME_APPR', 'FME_APPR002');
	  IF @ex < 1
	  BEGIN
		 CREATE INDEX FME_APPR002 ON FME_APPR(BUSINESS_UNIT, FMESN);
	  END;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go