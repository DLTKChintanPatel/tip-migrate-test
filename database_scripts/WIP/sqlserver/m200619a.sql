/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2020
   versions: WEB
      issue: TWJ-10
       desc: Add new columns in G_SETUP, AC_SECURITY_GROUP, G_DASHBOARD_CONFIG_WEB to accommodate dashboard freeform dataset and scheduling functionality
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200618b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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

	set @ex = dbo.columnExists('G_SETUP', 'ALW_FREEFORM_DATASET');
	if @ex < 1
	begin
		ALTER TABLE G_SETUP ADD ALW_FREEFORM_DATASET NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

	set @ex = dbo.columnExists('AC_SECURITY_GROUP', 'ALW_USR_TO_USE_FREEFORM_DATASET');
	if @ex < 1
	begin
		ALTER TABLE AC_SECURITY_GROUP_EXT ADD ALW_USR_TO_USE_FREEFORM_DATASET NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

	set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'IS_DEFINED');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD IS_DEFINED NVARCHAR(1) NOT NULL DEFAULT ('T');
	end;

	set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'EXECUTE_BUSINESS_UNIT');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD EXECUTE_BUSINESS_UNIT NVARCHAR(3);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go