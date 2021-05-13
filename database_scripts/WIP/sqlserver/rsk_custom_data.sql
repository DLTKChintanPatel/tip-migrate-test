/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/10/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New Table RSK_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'rsk_custom_data'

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

	set @ex = dbo.tableExists('RSK_CUSTOM_DATA');
	if @ex < 1
	begin
	  CREATE TABLE RSK_CUSTOM_DATA (
      RSK_CUSTOM_DATA_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      TEXT_VALUE nvarchar(255) NULL,
      NUMBER_VALUE numeric(14,4) NULL,
      DATE_VALUE datetime NULL,
      TEXT_MTSN numeric(10,0) NOT NULL,
      ATTACHMENT_GRP numeric(10,0) NOT NULL,
      START_TIME datetime NULL,
      END_TIME datetime NULL,
      ELAPSED_TIME numeric(10,0) NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED datetime NULL,
      REVISION numeric(10,0) NOT NULL,
      RSKSN numeric(10,0) NOT NULL,
      SCREEN_NAME nvarchar(80) NOT NULL,
      G_UI_ELEMENTS_FK numeric(10,0) NOT NULL,
      ELEMENT_ID numeric(10,0) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      CONSTRAINT RSK_CUSTOM_DATA_PK PRIMARY KEY (RSK_CUSTOM_DATA_PK)
    );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
