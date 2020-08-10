/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/10/2020
   versions: WEB
      issue: TWJ-630
       desc: New Table SR_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200810a'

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

	set @ex = dbo.tableExists('SR_CUSTOM_DATA');
	if @ex < 1
	begin
		CREATE TABLE SR_CUSTOM_DATA (
            SR_CUSTOM_DATA_PK numeric(10,0) NOT NULL IDENTITY(1,1),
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
            V_NUMBER nvarchar(30) NOT NULL,
            SITE_CODE nvarchar(15),
            SCREEN_NAME nvarchar(80) NOT NULL,
            G_UI_ELEMENTS_FK numeric(10,0) NOT NULL,
            ELEMENT_ID numeric(10,0) NOT NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            CONSTRAINT SR_CUSTOM_DATA_PK PRIMARY KEY(SR_CUSTOM_DATA_PK)            
		);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go