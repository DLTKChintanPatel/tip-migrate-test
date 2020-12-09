/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis Bemann
       date: 11/16/2019
   versions: 10.0.0.07
      issue: 37942
       desc: Need fields for Manufacturing Plan to be put in SFE PwAdmin; also moved menu item access for Manufacturing plan from MD to SFE
 New Fields: ALW_EDIT_MFG_PLAN, ALW_PRIOR_RLS_PLAN, ALW_RMV_HOLD, ALW_ASSOC_MFG_PLAN, ALW_ADD_REQUIREMENT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191117a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_EDIT_MFG_PLAN');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_MFG_PLAN NVARCHAR(1);	
	end;
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_PRIOR_RLS_PLAN');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_PRIOR_RLS_PLAN NVARCHAR(1);	
	end;
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_RMV_HOLD');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_RMV_HOLD NVARCHAR(1);	
	end;
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_ASSOC_MFG_PLAN');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_ASSOC_MFG_PLAN NVARCHAR(1);	
	end;
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_ADD_REQUIREMENT');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_ADD_REQUIREMENT NVARCHAR(1);	
	end;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191117a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE SFE_PWADMIN SET ALW_EDIT_MFG_PLAN = 'F' WHERE ALW_EDIT_MFG_PLAN IS NULL;
	UPDATE SFE_PWADMIN SET ALW_PRIOR_RLS_PLAN = 'F' WHERE ALW_PRIOR_RLS_PLAN IS NULL;
	UPDATE SFE_PWADMIN SET ALW_RMV_HOLD = 'F' WHERE ALW_RMV_HOLD IS NULL;
	UPDATE SFE_PWADMIN SET ALW_ASSOC_MFG_PLAN = 'F' WHERE ALW_ASSOC_MFG_PLAN IS NULL;
	UPDATE SFE_PWADMIN SET ALW_ADD_REQUIREMENT = 'F' WHERE ALW_ADD_REQUIREMENT IS NULL;
	
	set @ex = dbo.columnExists('MD_PWADMIN', 'ALW_EDIT_MFG_PLAN');
	if @ex > 0
	begin
		ALTER TABLE MD_PWADMIN DROP COLUMN ALW_EDIT_MFG_PLAN;
	end;
	
	set @ex = dbo.columnExists('MD_PWADMIN', 'ALW_PRIOR_RLS_PLAN');
	if @ex > 0
	begin
		ALTER TABLE MD_PWADMIN DROP COLUMN ALW_PRIOR_RLS_PLAN;
	end;
	
	set @ex = dbo.columnExists('MD_PWADMIN', 'ALW_RMV_HOLD');
	if @ex > 0
	begin
		ALTER TABLE MD_PWADMIN DROP COLUMN ALW_RMV_HOLD;
	end;
	
	set @ex = dbo.columnExists('MD_PWADMIN', 'ALW_ASSOC_MFG_PLAN');
	if @ex > 0
	begin
		ALTER TABLE MD_PWADMIN DROP COLUMN ALW_ASSOC_MFG_PLAN; /* Note that we are keeping ALW_ADD_REQUIREMENT because something else uses it. */
	end;
	
	UPDATE AC_MENU_WEB SET MODULE_TYPE = 'SFE' WHERE MENU_ITEM = 'frmManufacturingPlan';
	UPDATE AC_MENU_WEB SET PARENT_MENU_ID = 822 WHERE MENU_ITEM = 'frmManufacturingPlan';
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
