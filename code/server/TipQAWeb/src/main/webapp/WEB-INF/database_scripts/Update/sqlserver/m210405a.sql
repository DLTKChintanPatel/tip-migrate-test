/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 04/05/2021
   versions: 10.0.0.16
      issue: TWJ-4636
       desc: Changing G_UI_CUSTOM_RECORDS to sns for specific instructions
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210405a'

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
    
    BEGIN
        UPDATE G_UI_CUSTOM_RECORDS set G_UI_CUSTOM_RECORDS.MODULE_NAME = 'SNS' WHERE G_UI_CUSTOM_RECORDS.G_UI_CUSTOM_RECORDS_PK IN
		(SELECT G_UI_RECORDS_TO_ELEMENTS.G_UI_CUSTOM_RECORDS_PK FROM G_UI_RECORDS_TO_ELEMENTS WHERE G_UI_RECORDS_TO_ELEMENTS.SCREEN_NAME = 'specificInstructions');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
