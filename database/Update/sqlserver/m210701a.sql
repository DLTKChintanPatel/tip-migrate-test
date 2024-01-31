/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date:07/01/2021
   versions: 10.0.0.16
      issue: TWJ-2332
       desc: New Table IM_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210701a'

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

	set @ex = dbo.tableExists('IM_CUSTOM_DATA');
	if @ex < 1
	begin

        CREATE TABLE IM_CUSTOM_DATA (
			TEXT_VALUE nvarchar(255),
			NUMBER_VALUE numeric(14,4),
			DATE_VALUE datetime,
			TEXT_MTSN numeric(10,0) NOT NULL,
			ATTACHMENT_GRP numeric(10,0) NOT NULL,
			START_TIME datetime,
			END_TIME datetime,
			ELAPSED_TIME numeric(10,0),
			WHO_MODIFIED nvarchar(8),
			DATE_MODIFIED datetime,
			REVISION numeric(10,0) NOT NULL,
			G_ITEM_MASTER_PK numeric(10,0) NOT NULL,
			SCREEN_NAME nvarchar(80) NOT NULL,
			G_UI_ELEMENTS_FK numeric(10,0) NOT NULL,
			ELEMENT_ID numeric(10,0) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			IM_CUSTOM_DATA_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CONSTRAINT IM_CUSTOM_DATA_PK PRIMARY KEY (IM_CUSTOM_DATA_PK)
		);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go