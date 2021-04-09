

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 09/04/2021
   versions: 10.0.0.16
   issue: TWJ-4332
   desc:  Create new table DATA_SEGMENT_SUP_OVERRIDE and Add new column to G_UI_ELEMENTS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210409a'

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
	set @ex = dbo.tableExists('DATA_SEGMENT_SUP_OVERRIDE');
	if @ex < 1
	begin
		CREATE TABLE DATA_SEGMENT_SUP_OVERRIDE (
			DATA_SEGMENT_SUP_OVERRIDE_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
			BATCH_PK NUMERIC(10,0) NOT NULL,
			ELEMENT_ID NUMERIC(10,0) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3) C NOT NULL,
			ELEMENT_REVISION NUMERIC(10,0) NOT NULL,
			OVERRIDE_MTSN NUMERIC(10,0) NOT NULL,
			OVERRIDE_ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
			WHO_APPROVED NVARCHAR(8)  NOT NULL,
			DATE_APPROVED DATETIME NOT NULL,
			OVERRIDDEN_FOR NVARCHAR(8)
		);
	end;
	

	set @ex = dbo.columnExists('G_UI_ELEMENTS', 'TOLERANCE_VALIDATION');
	if @ex < 1
	begin
	  ALTER TABLE G_UI_ELEMENTS ADD TOLERANCE_VALIDATION NVARCHAR(1) NOT NULL DEFAULT 'N' WITH VALUES;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go