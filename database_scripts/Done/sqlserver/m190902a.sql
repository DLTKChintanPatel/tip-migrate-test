/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/02/2019
   versions: WEB
      issue: 
       desc: Add new column HOST_TRANSACTION_TYPE_ID, TRANSACTION_TYPE to TCM_ALLOC_STAT table and TCM_OVER_CONSUMPTION_VLD to G_ITEM_MASTER_EXT table
	New Fields: HOST_TRANSACTION_TYPE_ID, TRANSACTION_TYPE, G_ITEM_MASTER_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190902a'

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
	set @ex = dbo.columnExists('TCM_ALLOC_STAT', 'HOST_TRANSACTION_TYPE_ID');
	if @ex < 1
	begin
		ALTER TABLE TCM_ALLOC_STAT ADD HOST_TRANSACTION_TYPE_ID nvarchar(40);	
	end;
	
	set @ex = dbo.columnExists('TCM_ALLOC_STAT', 'TRANSACTION_TYPE');
	if @ex < 1
	begin
		ALTER TABLE TCM_ALLOC_STAT ADD TRANSACTION_TYPE nvarchar(1);	
	end;

    IF COL_LENGTH('G_ITEM_MASTER_EXT','TCM_OVER_CONSUMPTION_VLD') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD TCM_OVER_CONSUMPTION_VLD nvarchar(1);	
	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190902a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE TCM_ALLOC_STAT SET TRANSACTION_TYPE = 'P' WHERE TRANSACTION_TYPE IS NULL;
	
	UPDATE G_ITEM_MASTER_EXT SET TCM_OVER_CONSUMPTION_VLD = 'N' WHERE TCM_OVER_CONSUMPTION_VLD IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
