/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table CM_RECORD
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123bf'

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


			
		  SET @ex = dbo.indexExists('CM_RECORD', 'CM_RECORD002');
		  IF @ex < 1
		  BEGIN
			CREATE INDEX CM_RECORD002 ON CM_RECORD (CM_STATUS, BUSINESS_UNIT);
		  END;
		  
		  SET @ex = dbo.indexExists('CM_RECORD', 'CM_RECORD003');
		  IF @ex < 1
		  BEGIN
			CREATE INDEX CM_RECORD003 ON CM_RECORD (CM_TYPE, BUSINESS_UNIT);
		  END;
		  
		  SET @ex = dbo.indexExists('CM_RECORD', 'CM_RECORD004');
		  IF @ex < 1
		  BEGIN
			CREATE INDEX CM_RECORD004 ON CM_RECORD(BUSINESS_UNIT, CMNUMBER);
		  END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go