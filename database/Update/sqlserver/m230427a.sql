/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 04/27/2023
   versions: 10.0.0.17
      issue: TWJ-9522
       desc: Add APPLIES_TO_DASHBOARD column to G_APPR_GROUPS_TO_LOGIN_REL table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm230427a'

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
	
	set @ex = dbo.columnExists('G_APPR_GROUPS_TO_LOGIN_REL', 'APPLIES_TO_DASHBOARD');
	if @ex < 1
	begin
		ALTER TABLE G_APPR_GROUPS_TO_LOGIN_REL ADD APPLIES_TO_DASHBOARD nvarchar(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
