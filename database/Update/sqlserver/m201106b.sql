/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/06/2020
   versions: WEB
      issue: TWJ-1017
       desc: Create a temporary table DM_CUSTOM_DATA_2 and move all DM_CUSTOM_DATA table data to new table
	   		 Finally delete DM_CUSTOM_DATA table and rename DM_CUSTOM_DATA_2 table as DM_CUSTOM_DATA
			 We needed to do that because old table primary key column was not identity column
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201106b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	set @ex = dbo.tableExists('DM_CUSTOM_DATA_2');
	if @ex < 1
	begin
		
		CREATE TABLE DM_CUSTOM_DATA_2 (
			DM_CUSTOM_DATA_PK numeric(10,0) NOT NULL IDENTITY(1,1),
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
			DMSN numeric(10,0) NOT NULL,
			G_UI_ELEMENTS_FK numeric(10,0) NOT NULL,
			ELEMENT_ID numeric(10,0) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL
		);
	end;

end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int
select @filename = 'm201106b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
if @res = 0
Begin

	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	set @ex = dbo.tableExists('DM_CUSTOM_DATA_2');
	set @ex2 = dbo.tableExists('DM_CUSTOM_DATA');
	if @ex >= 1 AND @ex2 >= 1
	begin
		INSERT INTO DM_CUSTOM_DATA_2 (TEXT_VALUE, NUMBER_VALUE, DATE_VALUE, TEXT_MTSN, ATTACHMENT_GRP, START_TIME, END_TIME, ELAPSED_TIME, WHO_MODIFIED, DATE_MODIFIED, REVISION, DMSN, G_UI_ELEMENTS_FK, ELEMENT_ID, BUSINESS_UNIT)
		SELECT TEXT_VALUE, NUMBER_VALUE, DATE_VALUE, TEXT_MTSN, ATTACHMENT_GRP, START_TIME, END_TIME, ELAPSED_TIME, WHO_MODIFIED, DATE_MODIFIED, REVISION, DMSN, G_UI_ELEMENTS_FK, ELEMENT_ID, BUSINESS_UNIT 
		FROM DM_CUSTOM_DATA;
	end 
	
end
go


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201106b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
if @res = 0
Begin

	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	set @ex = dbo.tableExists('DM_CUSTOM_DATA');
	if @ex >= 1
	begin
		DROP TABLE DM_CUSTOM_DATA;
	end 
	
end
go


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201106b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
if @res = 0
Begin

	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	set @ex = dbo.tableExists('DM_CUSTOM_DATA_2');
	if @ex >= 1
	begin
		ALTER TABLE DM_CUSTOM_DATA_2
		ADD CONSTRAINT DM_CUSTOM_DATA_PK PRIMARY KEY(DM_CUSTOM_DATA_PK);
		
		EXEC sp_rename 'DM_CUSTOM_DATA_2', 'DM_CUSTOM_DATA';
	end 

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  	execute update_end_step @p_update_filename = @filename;
	
end
go
