/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-9581
       desc: Add WORKFLOW and READ_ONLY column to G_LOGGED_IN_USERS table, 
		     WORKFLOW column to G_AUDIT_HOURLY_CNT table,
			 READONLY column to G_AUDIT table
			
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm230522a'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	set @ex = dbo.columnExists('G_LOGGED_IN_USERS', 'WORKFLOW');
	if @ex < 1
	begin
		ALTER TABLE G_LOGGED_IN_USERS ADD WORKFLOW nvarchar(8);
	end;
	
	set @ex = dbo.columnExists('G_LOGGED_IN_USERS', 'READ_ONLY');
	if @ex < 1
	begin
		ALTER TABLE G_LOGGED_IN_USERS ADD READ_ONLY nvarchar(1);
	end;
	
	set @ex = dbo.columnExists('G_AUDIT_HOURLY_CNT', 'WORKFLOW');
	if @ex < 1
	begin
		ALTER TABLE G_AUDIT_HOURLY_CNT ADD WORKFLOW nvarchar(1);
	end;
	
	set @ex = dbo.columnExists('G_AUDIT', 'READ_ONLY');
	if @ex < 1
	begin
		ALTER TABLE G_AUDIT ADD READ_ONLY nvarchar(1);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
