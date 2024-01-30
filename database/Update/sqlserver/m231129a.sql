/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/29/2023
   versions: 10.18
      issue: 1979493
       desc: Adding 'HOST_LAST_IMPORT_DATE' column into STG tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231129a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	set @ex = dbo.columnExists('STG_BOM_LOWER', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_BOM_LOWER ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_BOM_UPPER', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_BOM_UPPER ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_WO_PICK_LIST', 'HOST_LAST_IMPORT_DATE') ;
	if @ex < 1
	begin
	  ALTER TABLE STG_WO_PICK_LIST ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER_ROUTE_HEADER', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER_CUSTOMER', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_WORK_ORDER_CUSTOMER ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_SERIAL_ASSIGN', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_SERIAL_ASSIGN ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER_OPERATION_STEPS', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_PO_DISTRIBUTIONS', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_PO_DISTRIBUTIONS ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_SERIAL_NUM', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_SERIAL_NUM ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_RECEIVER_DATES', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_RECEIVER_DATES ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_CUSTOMER_SITES', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_CUSTOMER_SITES ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_CUSTOMER_SITE_CONTACTS', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_CUSTOMER_SITE_CONTACTS ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_PO_LINE_ITEM_CLAUSE', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_PO_LINE_ITEM_CLAUSE ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_VENDOR_SITES', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_VENDOR_SITES ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_PERSONNEL_BUM', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_PERSONNEL_BUM ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_PERSONNEL_BUM_JOB', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_PERSONNEL_BUM_JOB ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_NC_DETAIL', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_NC_DETAIL ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_NC_SERIAL', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_NC_SERIAL ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_GT_CAL_RESULT', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_GT_CAL_RESULT ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_GT_CAL_STD_USED', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
	  ALTER TABLE STG_GT_CAL_STD_USED ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
	end;
				

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go