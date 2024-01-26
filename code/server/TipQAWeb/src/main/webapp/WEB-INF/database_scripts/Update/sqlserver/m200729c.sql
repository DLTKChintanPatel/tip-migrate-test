/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
    date: 29/07/2020
    versions: 10.0.0.14
    issue: TWJ-92
    desc: Create Table G_UI_ASSET_SPEC_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200729c'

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
		
  set @ex = dbo.tableExists('G_UI_ASSET_SPEC_DATA');
	if @ex < 1
	begin
		CREATE TABLE G_UI_ASSET_SPEC_DATA  (
		    G_UI_ASSET_SPEC_DATA_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
		    G_UI_CUSTOM_RECORDS_PK NUMERIC(10, 0) NOT NULL,
        G_UI_ELEMENTS_ID NUMERIC(10, 0) NOT NULL,
        SCREEN_NAME NVARCHAR(80) NOT NULL,
        ROW_ID NUMERIC(10, 0) NOT NULL,
        GROUP_NO NUMERIC(10, 0) NOT NULL,
        ASSET_VALUE NVARCHAR(80),
        GROUP_NAME NVARCHAR(80) NOT NULL,
        IS_REQUIRED NVARCHAR(1) DEFAULT 'F' NOT NULL,
			  CONSTRAINT G_UI_ASSET_SPEC_DATA_PK PRIMARY KEY (G_UI_ASSET_SPEC_DATA_PK)
		);

    CREATE UNIQUE INDEX G_UI_ASSET_SPEC_DATA001 ON G_UI_ASSET_SPEC_DATA (G_UI_CUSTOM_RECORDS_PK, G_UI_ELEMENTS_ID, SCREEN_NAME, ROW_ID);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
