/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create index for NC_TYPE_EXT_HIST table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231121aq'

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
	
	SET @ex = dbo.indexExists('NC_TYPE_EXT_HIST', 'NC_TYPE_EXT_HIST001');
	IF @ex < 1
	BEGIN
		CREATE INDEX NC_TYPE_EXT_HIST001 ON NC_TYPE_EXT_HIST (BUSINESS_UNIT, TYPE_CODE);
	END;
	
	SET @ex = dbo.indexExists('NC_TYPE_EXT_HIST', 'NC_TYPE_EXT_HIST002');
	IF @ex < 1
	BEGIN
		CREATE INDEX NC_TYPE_EXT_HIST002 ON NC_TYPE_EXT_HIST (BUSINESS_UNIT, NC_TYPE_PK);
	END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go