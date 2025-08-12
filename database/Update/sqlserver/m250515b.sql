/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 05/15/2025
   versions: 10.19.3
   issue: 1915369
   desc: Updating new column SURVEY_BY_VALIDATE in the tables SR_SETUP and SR_SETUP_HIST to 'O' if it is NULL.
*/

DECLARE @filename VARCHAR(10)
DECLARE @res INT
DECLARE @ex INT
SELECT @filename = 'm250515b'
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.3';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename 
    RETURN
END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	
	SET @ex = dbo.columnExists('SR_SETUP', 'SURVEY_BY_VALIDATE');
    IF @ex > 0
    BEGIN
        UPDATE SR_SETUP SET SURVEY_BY_VALIDATE = 'O' WHERE SURVEY_BY_VALIDATE IS NULL;
    END;
	
	
	
	SET @ex = dbo.columnExists('SR_SETUP_HIST', 'SURVEY_BY_VALIDATE');
	IF @ex > 0
    BEGIN
        UPDATE SR_SETUP_HIST SET SURVEY_BY_VALIDATE = 'O' WHERE SURVEY_BY_VALIDATE IS NULL;
    END;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
END
go
