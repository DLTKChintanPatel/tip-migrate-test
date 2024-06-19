/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/19/2024
   versions: 10.18.2
   issue: 2134097
   desc: Delete Child Business unit's default defect code 0.

*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240619a'
execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.2';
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

    DELETE FROM G_DEFECT_CODES WHERE DEFECT_CODE = '0' AND BUSINESS_UNIT IN 
	(SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT WHERE BUSINESS_UNIT <> PARENT_BU AND PARENT_BU IS NOT NULL AND PARENT_BU <> '')
 
	
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go	