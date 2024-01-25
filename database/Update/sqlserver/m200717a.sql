/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/17/2020
   versions: 10.0.0.14
      issue: TWJ-573
       desc: Setting MRP_DISPOSITION_CODE default value for existing business units
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200717a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	UPDATE G_BUSINESS_UNIT
	SET G_BUSINESS_UNIT.MRP_DISPOSITION_CODE = 'Accept'
	WHERE G_BUSINESS_UNIT.MRP_DISPOSITION_CODE IS NULL
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go