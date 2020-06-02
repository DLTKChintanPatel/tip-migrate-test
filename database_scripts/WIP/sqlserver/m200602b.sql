/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 06/02/2020
   versions: 10.0.0.12
   issue: TQ-2316
   desc:  Update ELEMENT_SPEC_INPUT_TYPE and ELEMENT_SPEC_INPUT_VALUE to be N/A
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200602b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	
	UPDATE G_UI_RECORDS_TO_ELEMENTS SET ELEMENT_SPEC_INPUT_TYPE = 'N/A' WHERE ELEMENT_SPEC_INPUT_TYPE IS NULL;
	
	UPDATE G_UI_RECORDS_TO_ELEMENTS SET ELEMENT_SPEC_INPUT_VALUE = 'N/A' WHERE ELEMENT_SPEC_INPUT_VALUE IS NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go