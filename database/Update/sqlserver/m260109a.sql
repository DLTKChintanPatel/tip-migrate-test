/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Asik Gazi
       date: 01/09/2026
   versions: 10.20
      issue: 2538845
       desc: Add FORCE_CA_DATE_REQ column to CA_TYPE and CA_TYPE_HIST tables to support required validation for Date Response Due field
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @tex int;
DECLARE @cex int;
SELECT @filename = 'm260109a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';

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

    -- Check if CA_TYPE table exists
    SET @tex = dbo.tableExists('CA_TYPE');
	SET @cex = dbo.columnExists('CA_TYPE', 'FORCE_CA_DATE_REQ');

	IF @tex > 0 AND @cex = 0
	BEGIN
		-- Add FORCE_CA_DATE_REQ column to CA_TYPE table
		ALTER TABLE CA_TYPE ADD FORCE_CA_DATE_REQ NVARCHAR(1) NOT NULL DEFAULT 'F';

		-- Add description for CA_TYPE.FORCE_CA_DATE_REQ column
		EXEC sp_addextendedproperty
			@name = N'MS_Description',
			@value = N'Force Date Response Due. When checked (T) True, the user is required to enter a date into the Date Response Due field.',
			@level0type = N'SCHEMA', @level0name = N'dbo',
			@level1type = N'TABLE',  @level1name = N'CA_TYPE',
			@level2type = N'COLUMN', @level2name = N'FORCE_CA_DATE_REQ';
	END;

    -- Check if CA_TYPE_HIST table exists
    SET @tex = dbo.tableExists('CA_TYPE_HIST');
	SET @cex = dbo.columnExists('CA_TYPE_HIST', 'FORCE_CA_DATE_REQ');

	IF @tex > 0 AND @cex = 0
	BEGIN
		-- Add FORCE_CA_DATE_REQ column to CA_TYPE_HIST table
		ALTER TABLE CA_TYPE_HIST ADD FORCE_CA_DATE_REQ NVARCHAR(1) NOT NULL DEFAULT 'F';

		-- Add description for CA_TYPE_HIST.FORCE_CA_DATE_REQ column
		EXEC sp_addextendedproperty
			@name = N'MS_Description',
			@value = N'Force Date Response Due. When checked (T) True, the user is required to enter a date into the Date Response Due field.',
			@level0type = N'SCHEMA', @level0name = N'dbo',
			@level1type = N'TABLE',  @level1name = N'CA_TYPE_HIST',
			@level2type = N'COLUMN', @level2name = N'FORCE_CA_DATE_REQ';
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
