/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Riley
       date: 12/09/2019
   versions: 10.0.0.08
      issue: 38921
       desc: TIPQA WEB: When Mfg Plan was moved from MD to SFE, some MD PWADMIN Parameters were not moved
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191209a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALLOW_APPROVAL_OVERRIDE');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALLOW_APPROVAL_OVERRIDE NVARCHAR(1);	
	end;
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_EDIT_WORK_ORDER');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_WORK_ORDER NVARCHAR(1);	
	end;
	
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191209a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE SFE_PWADMIN SET ALLOW_APPROVAL_OVERRIDE = 'F' WHERE ALLOW_APPROVAL_OVERRIDE IS NULL;
	UPDATE SFE_PWADMIN SET ALW_EDIT_WORK_ORDER = 'F' WHERE ALW_EDIT_WORK_ORDER IS NULL;
	
	set @ex = dbo.columnExists('MD_PWADMIN', 'ALLOW_APPROVAL_OVERRIDE');
	if @ex > 0
	begin
		ALTER TABLE MD_PWADMIN DROP COLUMN ALLOW_APPROVAL_OVERRIDE;
	end;
	
	set @ex = dbo.columnExists('MD_PWADMIN', 'ALW_EDIT_WORK_ORDER');
	if @ex > 0
	begin
		ALTER TABLE MD_PWADMIN DROP COLUMN ALW_EDIT_WORK_ORDER;
	end;
	
	set @ex = dbo.columnExists('MD_PWADMIN', 'ALW_ADD_REQUIREMENT');
	if @ex > 0
	begin
		ALTER TABLE MD_PWADMIN DROP COLUMN ALW_ADD_REQUIREMENT;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go




