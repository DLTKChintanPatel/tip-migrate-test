/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/04/2019
   versions: WEB
      issue: 
       desc: Add new column MACHINE_CAPABLE, MACHINE_DATA_RETRIEVAL_METHOD, MACHINE_DATA_DEVICE_ID to G_UI_ELEMENTS table
	New Fields: MACHINE_CAPABLE, MACHINE_DATA_RETRIEVAL_METHOD, MACHINE_DATA_DEVICE_ID
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190904a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	set @ex = dbo.columnExists('G_UI_ELEMENTS', 'MACHINE_CAPABLE');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ELEMENTS ADD MACHINE_CAPABLE nvarchar(1);	
	end;
    set @ex = dbo.columnExists('G_UI_ELEMENTS', 'MACHINE_DATA_RETRIEVAL_METHOD');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ELEMENTS ADD MACHINE_DATA_RETRIEVAL_METHOD nvarchar(1);	
	end;
    set @ex = dbo.columnExists('G_UI_ELEMENTS', 'MACHINE_DATA_DEVICE_ID');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ELEMENTS ADD MACHINE_DATA_DEVICE_ID nvarchar(40);	
	end;
	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190904a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE G_UI_ELEMENTS SET MACHINE_CAPABLE = 'F' WHERE MACHINE_CAPABLE IS NULL AND (ELEMENT_TYPE = 'spcDataEntry' OR ELEMENT_TYPE = 'input' OR ELEMENT_TYPE = 'number');
    UPDATE G_UI_ELEMENTS SET MACHINE_DATA_RETRIEVAL_METHOD = 'S' WHERE MACHINE_DATA_RETRIEVAL_METHOD IS NULL AND (ELEMENT_TYPE = 'spcDataEntry' OR ELEMENT_TYPE = 'input' OR ELEMENT_TYPE = 'number');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go




