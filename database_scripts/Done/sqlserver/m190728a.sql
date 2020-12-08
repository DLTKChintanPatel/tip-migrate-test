/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/28/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add NC Type settings for custom email notifications
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190728a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'NOTI_TEMPLT_WARN_USER');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_WARN_USER NVARCHAR(100) DEFAULT('Default NC Notification Template');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'NOTI_TEMPLT_ESCALATION');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_ESCALATION NVARCHAR(100) DEFAULT('Default NC Escalation Template');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'NOTI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_ASSIGNED NVARCHAR(100) DEFAULT('Default NC Escalation Template');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'NOTI_TEMPLT_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_APPROVED NVARCHAR(100) DEFAULT('Default NC Escalation Template');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'NOTI_TEMPLT_TASK_COMPLETED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_TASK_COMPLETED NVARCHAR(100) DEFAULT('Default NC Escalation Template');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'USE_EMAIL_FOR_NC');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_NC NVARCHAR(1) DEFAULT('T');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'USE_EMAIL_FOR_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_APPROVED NVARCHAR(1) DEFAULT('T');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'USE_EMAIL_FOR_TASK_COMPLETED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_TASK_COMPLETED NVARCHAR(1) DEFAULT('T');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'NOTI_TEMPLT_WARN_USER');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_WARN_USER NVARCHAR(100);	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'NOTI_TEMPLT_ESCALATION');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_ESCALATION NVARCHAR(100);	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'NOTI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_ASSIGNED NVARCHAR(100);	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'NOTI_TEMPLT_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_APPROVED NVARCHAR(100);	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'NOTI_TEMPLT_TASK_COMPLETED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_TASK_COMPLETED NVARCHAR(100);	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'USE_EMAIL_FOR_NC');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_NC NVARCHAR(1);	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'USE_EMAIL_FOR_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_APPROVED NVARCHAR(1);	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'USE_EMAIL_FOR_TASK_COMPLETED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_TASK_COMPLETED NVARCHAR(1);	
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go