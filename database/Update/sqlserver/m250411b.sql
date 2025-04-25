/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/11/2025
   versions: 10.19.1
      issue: 2302422
       desc: Updating G_UI_ELEMENTS_REVISION column to NULL in G_UI_RECORDS_TO_ELEMENTS table for the screens where data can be imported.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int
select  @filename = 'm250411b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.1';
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
	

	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'G_UI_ELEMENTS_REVISION');
	if @ex > 0
	begin
	  UPDATE G_UI_RECORDS_TO_ELEMENTS SET G_UI_ELEMENTS_REVISION = NULL WHERE SCREEN_NAME NOT IN ('shopData', 'specificInstructions', 'specificCriteriaDetail', 'logEvents', 'logEventsViewEvent', 'tcDetail', 'ipCommonCriteriaDetail', 'ipSpecificCriteriaDetail', 'riCommonCriteriaDetail', 'riSpecificCriteriaDetail', 'cmIdentification', 'cmProcessing', 'cmClosure', 'itemMasterPartNumber');
	end;
		
		

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go