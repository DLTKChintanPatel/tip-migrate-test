/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/29/2020
   versions: 10.0.0.14
   issue: TWJ-92
   desc:  DROP ELEMENT_SPEC_INPUT_TYPE AND ELEMENT_SPEC_INPUT_VALUE COLUMN in G_UI_RECORDS_TO_ELEMENTS AND UPDATE UNIQUE INDEX
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200729d'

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
	DELETE FROM G_UI_RECORDS_TO_ELEMENTS where G_UI_ELEMENTS_PK in (select ELEMENT_ID from G_UI_ELEMENTS where ELEMENT_TYPE = 'recordAsset')

	set @ex = dbo.indexExists('G_UI_RECORDS_TO_ELEMENTS', 'G_UI_RECORDS_TO_ELEMENTS001');
	if @ex > 0
	begin
	    DROP INDEX G_UI_RECORDS_TO_ELEMENTS.G_UI_RECORDS_TO_ELEMENTS001;
	end;
	
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'ELEMENT_SPEC_INPUT_TYPE');
	if @ex > 0
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS DROP COLUMN  ELEMENT_SPEC_INPUT_TYPE;
	end;

		
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'ELEMENT_SPEC_INPUT_VALUE');
	if @ex > 0
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS DROP COLUMN  ELEMENT_SPEC_INPUT_VALUE;
	end;
	
	set @ex = dbo.indexExists('G_UI_RECORDS_TO_ELEMENTS', 'G_UI_RECORDS_TO_ELEMENTS001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX G_UI_RECORDS_TO_ELEMENTS001 ON G_UI_RECORDS_TO_ELEMENTS (G_UI_CUSTOM_RECORDS_PK, G_UI_ELEMENTS_PK, SCREEN_NAME);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
