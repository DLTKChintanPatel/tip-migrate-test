/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2019
   versions: WEB
      issue: 
       desc: Add new security parameters for background processes
 New Fields: ALW_APPLY_VIEW, ALW_PREVIEW_VIEW_RESULTS, ALW_ACCESS_CONFIGURE_SCHEMA, ALW_DELETE_INTERFACE_PROFILE, ALW_ADD_EDIT_INTERFACE_PROFILE
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190715a'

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
  IF COL_LENGTH('AC_PWADMIN','ALW_APPLY_VIEW') IS NULL
    ALTER TABLE AC_PWADMIN ADD ALW_APPLY_VIEW NVARCHAR(1) DEFAULT ('F') NOT NULL;
	
  IF COL_LENGTH('AC_PWADMIN','ALW_PREVIEW_VIEW_RESULTS') IS NULL
    ALTER TABLE AC_PWADMIN ADD ALW_PREVIEW_VIEW_RESULTS NVARCHAR(1) DEFAULT ('F') NOT NULL;
	
  IF COL_LENGTH('AC_PWADMIN','ALW_ACCESS_CONFIGURE_SCHEMA') IS NULL
    ALTER TABLE AC_PWADMIN ADD ALW_ACCESS_CONFIGURE_SCHEMA NVARCHAR(1) DEFAULT ('F') NOT NULL;
	
  IF COL_LENGTH('AC_PWADMIN','ALW_DELETE_INTERFACE_PROFILE') IS NULL
    ALTER TABLE AC_PWADMIN ADD ALW_DELETE_INTERFACE_PROFILE NVARCHAR(1) DEFAULT ('F') NOT NULL;
	
  IF COL_LENGTH('AC_PWADMIN','ALW_ADD_EDIT_INTERFACE_PROFILE') IS NULL
    ALTER TABLE AC_PWADMIN ADD ALW_ADD_EDIT_INTERFACE_PROFILE NVARCHAR(1) DEFAULT ('F') NOT NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go