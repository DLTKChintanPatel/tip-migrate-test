/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
   mods by: Enosis
   date: 09/29/2021
   versions: 10.0.0.16
   issue: TWJ-5820
   desc: Increase CM_TYPE column size to 4 in table 
		 CM_APPROVALS, CM_TYPE_CA_TYPE_REL, CM_TYPE_RPT_TYPE_REL, and CM_TYPE_TASK_PLAN_TMPLT
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210929a'
DECLARE @ex int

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
	
	set @ex = dbo.columnExists('CM_APPROVALS', 'CM_TYPE');
	if @ex > 0
	begin
		ALTER TABLE CM_APPROVALS ALTER COLUMN CM_TYPE NVARCHAR(4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('CM_TYPE_CA_TYPE_REL', 'CM_TYPE');
	if @ex > 0
	begin
		ALTER TABLE CM_TYPE_CA_TYPE_REL ALTER COLUMN CM_TYPE NVARCHAR(4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('CM_TYPE_RPT_TYPE_REL', 'CM_TYPE');
	if @ex > 0
	begin
		ALTER TABLE CM_TYPE_RPT_TYPE_REL ALTER COLUMN CM_TYPE NVARCHAR(4) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('CM_TYPE_TASK_PLAN_TMPLT', 'CM_TYPE');
	if @ex > 0
	begin
		ALTER TABLE CM_TYPE_TASK_PLAN_TMPLT ALTER COLUMN CM_TYPE NVARCHAR(4) NOT NULL;
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
