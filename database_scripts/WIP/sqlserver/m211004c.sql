/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/04/2021
   versions: 10.0.0.16
      issue: TWJ-2345
       desc: Create new table "TRACEABLE_CUSTOM_DATA"
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211004c'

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

	set @ex = dbo.tableExists('TRACEABLE_CUSTOM_DATA');
	if @ex < 1
	begin
		CREATE TABLE TRACEABLE_CUSTOM_DATA (
            TRACEABLE_CUSTOM_DATA_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
            TEXT_VALUE NVARCHAR(255) NULL,
            NUMBER_VALUE NUMERIC(14,4) NULL,
            DATE_VALUE DATETIME NULL,
            TEXT_MTSN NUMERIC(10,0) NOT NULL,
            ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
            START_TIME DATETIME NULL,
            END_TIME DATETIME NULL,
            ELAPSED_TIME NUMERIC(10,0) NULL,
            WHO_MODIFIED NVARCHAR(8) NULL,
            DATE_MODIFIED DATETIME NULL,
            SCREEN_NAME NVARCHAR(80) NOT NULL,
            G_UI_ELEMENTS_FK NUMERIC(10,0) NOT NULL,
            ELEMENT_ID NUMERIC(10,0) NOT NULL,
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            ULSN NUMERIC(10,0) NOT NULL,
            UL_REV NUMERIC(10,4) NOT NULL,
            LLSN NUMERIC(10,0) NOT NULL,
            CONSTRAINT TRACEABLE_CUSTOM_DATA_PK PRIMARY KEY (TRACEABLE_CUSTOM_DATA_PK)
        );
	end;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go