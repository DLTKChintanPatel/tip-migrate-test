/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/22/2019
    versions: 7.10.10
      issue: 35655
       desc: Add Export Classification fields to AC_EXPORT_LICENSE and AUDIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190722a'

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
	set @ex = dbo.columnExists('AC_EXPORT_LICENSE', 'EXPORT_CLASSIFICATION_US');
	if @ex < 1
	begin
		alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_US nvarchar(50);	
	end;
	
	set @ex = dbo.columnExists('AC_EXPORT_LICENSE', 'EXPORT_CLASSIFICATION_UK');
	if @ex < 1
	begin
		alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_UK nvarchar(50);	
	end;
	 
	set @ex = dbo.columnExists('AC_EXPORT_LICENSE_AUDIT', 'EXPORT_CLASSIFICATION_US');
	if @ex < 1
	begin
		alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_US nvarchar(50);	
	end;
	
	set @ex = dbo.columnExists('AC_EXPORT_LICENSE_AUDIT', 'EXPORT_CLASSIFICATION_UK');
	if @ex < 1
	begin
		alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_UK nvarchar(50); 	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go