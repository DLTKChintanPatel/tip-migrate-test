/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table GT_FED_SUPPLY_CODE_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123y'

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


	
  SET @ex = dbo.indexExists('GT_FED_SUPPLY_CODE_EXT', 'GT_FED_SUPPLY_CODE_EXT001');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_FED_SUPPLY_CODE_EXT001 ON GT_FED_SUPPLY_CODE_EXT (BUSINESS_UNIT, FED_SUPPLY_CODE);
  END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go