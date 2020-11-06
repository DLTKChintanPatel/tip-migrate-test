/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/06/2020
   versions: 10.0.0.15
      issue: TWJ-1017
       desc: Create copy of DM_CUSTOM_DATA table to add Identity column
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int
select @filename = 'm201106c'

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
	set @ex2 = dbo.tableExists('DM_CUSTOM_DATA');
	if @ex >= 1 AND @ex2 >= 1
	begin
		INSERT INTO DM_CUSTOM_DATA_2 (TEXT_VALUE, NUMBER_VALUE, DATE_VALUE, TEXT_MTSN, ATTACHMENT_GRP, START_TIME, END_TIME, ELAPSED_TIME, WHO_MODIFIED, DATE_MODIFIED, REVISION, DMSN, G_UI_ELEMENTS_FK, ELEMENT_ID, BUSINESS_UNIT)
		SELECT TEXT_VALUE, NUMBER_VALUE, DATE_VALUE, TEXT_MTSN, ATTACHMENT_GRP, START_TIME, END_TIME, ELAPSED_TIME, WHO_MODIFIED, DATE_MODIFIED, REVISION, DMSN, G_UI_ELEMENTS_FK, ELEMENT_ID, BUSINESS_UNIT 
		FROM DM_CUSTOM_DATA;
	end 
	
end
go