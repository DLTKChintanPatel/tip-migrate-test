/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/16/2024
   versions: 10.19
      issue: 2113209
       desc: Add INTEGRATE_SM_PART_STATUS_DM column in SR_SETUP and SR_SETUP_HIS tables.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm240416a1';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	SET @ex = dbo.columnExists('SR_SETUP', 'INTEGRATE_SM_PART_STATUS_DM');
	IF @ex < 1
        BEGIN
            ALTER TABLE SR_SETUP ADD INTEGRATE_SM_PART_STATUS_DM NVARCHAR(1) DEFAULT 'F' WITH VALUES;
        END;

	SET @ex = dbo.columnExists('SR_SETUP_HIST', 'INTEGRATE_SM_PART_STATUS_DM');
	IF @ex < 1
        BEGIN
            ALTER TABLE SR_SETUP_HIST ADD INTEGRATE_SM_PART_STATUS_DM NVARCHAR(1) DEFAULT 'F' WITH VALUES;
        END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
