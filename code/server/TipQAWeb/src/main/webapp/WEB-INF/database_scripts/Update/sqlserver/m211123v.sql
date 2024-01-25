/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table GT_CRIT_REQ_TOOLS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123v'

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


	
  SET @ex = dbo.indexExists('GT_CRIT_REQ_TOOLS', 'GT_CRIT_REQ_TOOLS001');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CRIT_REQ_TOOLS001 ON GT_CRIT_REQ_TOOLS (BUSINESS_UNIT, CRIT_SN, CRIT_CODE, CRIT_REV);
  END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go