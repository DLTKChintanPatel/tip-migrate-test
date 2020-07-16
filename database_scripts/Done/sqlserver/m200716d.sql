/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 16/07/2020
   versions: 10.0.0.14
      issue: TWJ-606
       desc: ADD new columns REQ_TASK_ACTION_DUE_DATE, STATUS_FOR_TASK_EMAIL, 
	   		 SEND_TASK_EMAIL_ASSIGNED, SEND_TASK_EMAIL_APPROVED, SEND_TASK_EMAIL_PRIOR 
			 in CA_TYPE_EXT amd CA_TYPE_EXT_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200716d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.columnExists('CA_TYPE_EXT', 'REQ_TASK_ACTION_DUE_DATE');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD REQ_TASK_ACTION_DUE_DATE NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT', 'STATUS_FOR_TASK_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD STATUS_FOR_TASK_EMAIL NVARCHAR(1) NOT NULL DEFAULT 'P';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT', 'SEND_TASK_EMAIL_ASSIGNED');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD SEND_TASK_EMAIL_ASSIGNED NVARCHAR(1) NOT NULL DEFAULT 'T';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT', 'SEND_TASK_EMAIL_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD SEND_TASK_EMAIL_APPROVED NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT', 'SEND_TASK_EMAIL_PRIOR');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD SEND_TASK_EMAIL_PRIOR NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'REQ_TASK_ACTION_DUE_DATE');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD REQ_TASK_ACTION_DUE_DATE NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'STATUS_FOR_TASK_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD STATUS_FOR_TASK_EMAIL NVARCHAR(1) NOT NULL DEFAULT 'P';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'SEND_TASK_EMAIL_ASSIGNED');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD SEND_TASK_EMAIL_ASSIGNED NVARCHAR(1) NOT NULL DEFAULT 'T';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'SEND_TASK_EMAIL_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD SEND_TASK_EMAIL_APPROVED NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'SEND_TASK_EMAIL_PRIOR');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD SEND_TASK_EMAIL_PRIOR NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go