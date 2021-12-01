/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table CM_ENG_CHNG_REQ_REL_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123bd'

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


			
		  SET @ex = dbo.indexExists('CM_ENG_CHNG_REQ_REL_HIST', 'CM_ENG_CHNG_REQ_REL_HIST001');
		  IF @ex < 1
		  BEGIN
			CREATE INDEX CM_ENG_CHNG_REQ_REL_HIST001 ON CM_ENG_CHNG_REQ_REL_HIST (BUSINESS_UNIT, CMSN);
		  END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go