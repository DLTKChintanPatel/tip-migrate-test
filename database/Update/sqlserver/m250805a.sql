/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 08/05/2025
   versions: 10.19.5
      issue: 2440803
       desc: Fix trigger names and sequences for G_DASHBOARD_USER_WEB and G_DASHBOARD_CONFIG_WEB (Oracle only - SQL Server uses IDENTITY)
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250805a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.5';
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
	
	-- No action needed for SQL Server as it uses IDENTITY columns instead of sequences and triggers
	-- The trigger naming issue identified in issue 2440803 only affects Oracle database
	-- This script exists to maintain consistency with the Oracle migration script o250805a.sql
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go