/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 06/02/2020
   versions: 10.0.0.13
   issue: TQ-2316
   desc:  DROP ELEMENT_SPEC_DATA COLUMN AND ADD ELEMENT_SPEC_INPUT_TYPE AND ELEMENT_SPEC_INPUT_VALUE COLUMN in G_UI_RECORDS_TO_ELEMENTS AND UPDATE UNIQUE INDEX
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200602a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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
	
	set @ex = dbo.indexExists('G_UI_RECORDS_TO_ELEMENTS', 'G_UI_RECORDS_TO_ELEMENTS001');
	if @ex > 0
	begin
	    DROP INDEX G_UI_RECORDS_TO_ELEMENTS.G_UI_RECORDS_TO_ELEMENTS001;
	end;
	
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'ELEMENT_SPEC_DATA');
	if @ex > 0
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS DROP COLUMN  ELEMENT_SPEC_DATA;
	end;

		
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'ELEMENT_SPEC_INPUT_TYPE');
	if @ex < 1
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD ELEMENT_SPEC_INPUT_TYPE nvarchar(20);
	end;
	
   	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'ELEMENT_SPEC_INPUT_VALUE');
    if @ex < 1
    begin
        ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD ELEMENT_SPEC_INPUT_VALUE nvarchar(20);
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200602a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE G_UI_RECORDS_TO_ELEMENTS SET ELEMENT_SPEC_INPUT_TYPE = 'N/A' WHERE ELEMENT_SPEC_INPUT_TYPE IS NULL;
	UPDATE G_UI_RECORDS_TO_ELEMENTS SET ELEMENT_SPEC_INPUT_VALUE = 'N/A' WHERE ELEMENT_SPEC_INPUT_VALUE IS NULL;
	
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'ELEMENT_SPEC_INPUT_TYPE');
	if @ex > 0
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ALTER COLUMN ELEMENT_SPEC_INPUT_TYPE nvarchar(20) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'ELEMENT_SPEC_INPUT_VALUE');
	if @ex > 0
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ALTER COLUMN ELEMENT_SPEC_INPUT_VALUE nvarchar(20) NOT NULL;
	end;
	
	set @ex = dbo.indexExists('G_UI_RECORDS_TO_ELEMENTS', 'G_UI_RECORDS_TO_ELEMENTS001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX G_UI_RECORDS_TO_ELEMENTS001 ON G_UI_RECORDS_TO_ELEMENTS (G_UI_CUSTOM_RECORDS_PK, G_UI_ELEMENTS_PK, SCREEN_NAME, ELEMENT_SPEC_INPUT_TYPE, ELEMENT_SPEC_INPUT_VALUE);
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go