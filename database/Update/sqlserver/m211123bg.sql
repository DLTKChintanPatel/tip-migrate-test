/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table DATA_SEGMENT_SUP_OVERRIDE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123bg'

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


			
		  SET @ex = dbo.indexExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATA_SEGMENT_SUP_OVERRIDE001');
		  IF @ex < 1
		  BEGIN
			CREATE INDEX DATA_SEGMENT_SUP_OVERRIDE001 ON DATA_SEGMENT_SUP_OVERRIDE(BATCH_PK, ELEMENT_ID, BUSINESS_UNIT);
		  END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go