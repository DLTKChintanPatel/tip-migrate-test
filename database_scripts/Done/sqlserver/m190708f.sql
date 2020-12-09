/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/2/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional fields to G_TRANSACT_LOG 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190708f'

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
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'V_NUMBER');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add V_NUMBER nvarchar(30);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'SITE_CODE');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add SITE_CODE nvarchar(15);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'MODULE_TYPE');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add MODULE_TYPE nvarchar(5);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'SEQUENCE_NUMBER');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add SEQUENCE_NUMBER numeric(10,0);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'REVISION');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add REVISION nvarchar(10);	
	end;	
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'EVENT_TYPE');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add EVENT_TYPE nvarchar(20);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'FORM');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add FORM nvarchar(40);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'FILENAME');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add FILENAME nvarchar(255);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'YEAR_MONTH');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add YEAR_MONTH nvarchar(41);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'AT_SN');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add AT_SN numeric(10,0);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'EXPORT_LICENSE');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add EXPORT_LICENSE nvarchar(20);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'EXPORT_DATE_VALID');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add EXPORT_DATE_VALID datetime;	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'EXPORT_CLASSIFICATION_US');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_US nvarchar(50);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'EXPORT_CLASSIFICATION_UK');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_UK nvarchar(60);	
	end;
	
	set @ex = dbo.columnExists('G_TRANSACT_LOG', 'CONNECTION_IP');
	if @ex < 1
	begin
		alter table G_TRANSACT_LOG add CONNECTION_IP nvarchar(45);	
	end;
	
	
	exec sp_rename 'G_SETUP.ENABLE_TRANSACTION_LOGGING', 'ENABLE_EXTERNAL_TRANS_LOGGING', 'COLUMN';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	

