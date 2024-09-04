/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/04/2024
   versions: 10.19
      issue: 2062796
       desc: Add columns SEND_EMAIL_AT_STATUS_WAITING and ACTIVATE_PARALLEL_EMAIL to G_PLANNING_APPROVAL_TYPE table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240904a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

	set @ex = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'SEND_EMAIL_AT_STATUS_WAITING');
	if @ex < 1
	begin
		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD SEND_EMAIL_AT_STATUS_WAITING NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'ACTIVATE_PARALLEL_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD ACTIVATE_PARALLEL_EMAIL NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'MFG_PLAN_NOTI_TEMPLT');
	if @ex < 1
	begin
		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD MFG_PLAN_NOTI_TEMPLT NVARCHAR(100) DEFAULT('Default Mfg. Plan Template') WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'WORK_ORDER_NOTI_TEMPLT');
	if @ex < 1
	begin
		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD WORK_ORDER_NOTI_TEMPLT NVARCHAR(100) DEFAULT('Default Work Order Template') WITH VALUES;
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go