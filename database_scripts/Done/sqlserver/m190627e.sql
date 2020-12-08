/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: COOLER_LIFE_MINUTES, COOLER_LIFE_WARNING_MINUTES, COOLER_EXPIRATION_DATE, REMAINING_COOLER_MINUTES, STORAGE_TYPE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190627e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	IF COL_LENGTH('G_ITEM_MASTER_EXT','COOLER_LIFE_MINUTES') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD COOLER_LIFE_MINUTES numeric(10,0);

	IF COL_LENGTH('G_ITEM_MASTER_EXT','COOLER_LIFE_WARNING_MINUTES') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD COOLER_LIFE_WARNING_MINUTES numeric(10,0);
	
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'COOLER_EXPIRATION_DATE');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD COOLER_EXPIRATION_DATE datetime;	
	end;
	
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'REMAINING_COOLER_MINUTES');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD REMAINING_COOLER_MINUTES numeric(10,0);	
	end;
	
	set @ex = dbo.columnExists('GT_MASTER', 'STORAGE_TYPE');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER ADD STORAGE_TYPE nvarchar(7);	
	end;
	
	set @ex = dbo.columnExists('GT_MASTER_HIST', 'STORAGE_TYPE');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER_HIST ADD STORAGE_TYPE nvarchar(7);	
	end;
	
	set @ex = dbo.columnExists('TCM_TRANSACTION', 'STORAGE_TYPE');
	if @ex < 1
	begin
		ALTER TABLE TCM_TRANSACTION ADD STORAGE_TYPE nvarchar(7);	
	end;
	

	

	
	
	
	
	
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190627e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE GT_MASTER SET STORAGE_TYPE = 'N/A' WHERE STORAGE_TYPE IS NULL;

    UPDATE GT_MASTER_HIST SET STORAGE_TYPE = 'N/A' WHERE STORAGE_TYPE IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
