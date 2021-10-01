/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/27/2021
   versions: 10.0.0.16
      issue: TWJ-5855
       desc: New column SEND_TASK_EMAIL_APPROVED and USE_EMAIL_FOR_CM in Table CM_TYPE and CM_TYPE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210927s'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	set @ex = dbo.columnExists('CM_TYPE', 'SEND_TASK_EMAIL_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE CM_TYPE ADD SEND_TASK_EMAIL_APPROVED NVARCHAR(1) NOT NULL DEFAULT ('T');
	end;
	
	set @ex = dbo.columnExists('CM_TYPE_HIST', 'SEND_TASK_EMAIL_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE CM_TYPE_HIST ADD SEND_TASK_EMAIL_APPROVED NVARCHAR(1) NOT NULL DEFAULT ('T');
	end;
	
	set @ex = dbo.columnExists('CM_TYPE', 'USE_EMAIL_FOR_CM');
	if @ex < 1
	begin
		ALTER TABLE CM_TYPE ADD USE_EMAIL_FOR_CM NVARCHAR(1) NOT NULL DEFAULT ('T');
	end;
	
	set @ex = dbo.columnExists('CM_TYPE_HIST', 'USE_EMAIL_FOR_CM');
	if @ex < 1
	begin
		ALTER TABLE CM_TYPE_HIST ADD USE_EMAIL_FOR_CM NVARCHAR(1) NOT NULL DEFAULT ('T');
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go