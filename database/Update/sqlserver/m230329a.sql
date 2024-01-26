/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 03/29/2023
   versions: 10.0.0.17
      issue: TWJ-8815
       desc: Alter DM_NOTIFICATIONS, DM_NOTIFICATIONS_HIST tables column APPROVAL_GROUP, allow it to be null. Remove APPROVAL_GROUP from the unique non clustered indexes.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230329a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	set @ex = dbo.indexExists('DM_NOTIFICATIONS', 'DM_NOTIFICATIONS01');
	if @ex > 0
	begin
		DROP INDEX DM_NOTIFICATIONS01 ON DM_NOTIFICATIONS;
	end;
	
	
	set @ex = dbo.columnExists('DM_NOTIFICATIONS', 'APPROVAL_GROUP');
	if @ex > 0
	begin
		ALTER TABLE DM_NOTIFICATIONS ALTER COLUMN APPROVAL_GROUP nvarchar(8) NULL;
	end;
	
	set @ex = dbo.indexExists('DM_NOTIFICATIONS_HIST', 'DM_NOTIFICATIONSHIST01');
	if @ex > 0
	begin
		DROP INDEX DM_NOTIFICATIONSHIST01 ON DM_NOTIFICATIONS_HIST;
	end;
	
	set @ex = dbo.columnExists('DM_NOTIFICATIONS_HIST', 'APPROVAL_GROUP');
	if @ex > 0
	begin
		ALTER TABLE DM_NOTIFICATIONS_HIST ALTER COLUMN APPROVAL_GROUP nvarchar(8) NULL;
	end;
	
	set @ex = dbo.columnExists('DM_NOTIFICATIONS', 'SUPPLIER_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE DM_NOTIFICATIONS ADD SUPPLIER_NUMBER nvarchar(30) NULL;
	end;
	
	set @ex = dbo.columnExists('DM_NOTIFICATIONS', 'SUPPLIER_SITE_CODE');
	if @ex < 1
	begin
		ALTER TABLE DM_NOTIFICATIONS ADD SUPPLIER_SITE_CODE nvarchar(15) NULL;
	end;
	
	set @ex = dbo.columnExists('DM_NOTIFICATIONS', 'CUSTOMER_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE DM_NOTIFICATIONS ADD CUSTOMER_NUMBER nvarchar(30) NULL;
	end;
	
	set @ex = dbo.columnExists('DM_NOTIFICATIONS_HIST', 'SUPPLIER_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE DM_NOTIFICATIONS_HIST ADD SUPPLIER_NUMBER nvarchar(30) NULL;
	end;
	
	set @ex = dbo.columnExists('DM_NOTIFICATIONS_HIST', 'SUPPLIER_SITE_CODE');
	if @ex < 1
	begin
		ALTER TABLE DM_NOTIFICATIONS_HIST ADD SUPPLIER_SITE_CODE nvarchar(15) NULL;
	end;
	
	set @ex = dbo.columnExists('DM_NOTIFICATIONS_HIST', 'CUSTOMER_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE DM_NOTIFICATIONS_HIST ADD CUSTOMER_NUMBER nvarchar(30) NULL;
	end;
	
	set @ex = dbo.indexExists('DM_NOTIFICATIONS_HIST', 'DM_NOTIFICATIONSHIST01');
	if @ex < 1
	begin
		CREATE INDEX DM_NOTIFICATIONSHIST01 ON DM_NOTIFICATIONS_HIST (DMSN, DOC_REV, BUSINESS_UNIT, REVISION, APPROVAL_GROUP, SUPPLIER_NUMBER, CUSTOMER_NUMBER);
	end;
	
	set @ex = dbo.indexExists('DM_NOTIFICATIONS', 'DM_NOTIFICATIONS01');
	if @ex < 1
	begin
		CREATE INDEX DM_NOTIFICATIONS01 ON DM_NOTIFICATIONS (DMSN, DOC_REV, BUSINESS_UNIT, APPROVAL_GROUP, SUPPLIER_NUMBER, CUSTOMER_NUMBER);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go