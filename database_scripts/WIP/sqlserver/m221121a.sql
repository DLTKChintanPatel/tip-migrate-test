/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/16/2022
   versions: 10.0.0.17
      issue: TWJ-8509
       desc: Add RESPONSIBLE_USER column to NCLINE, NCLINE_HIST, NCLINE_C, NCLINE_C_HIST, NCLINE_CLS, NCLINE_CLS_HIST, NCLINE_D and NCLINE_D_HIST.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm221121a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';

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
	
	-- Updating NCLINE and NCLINE_HIST tables --
	
	SET @ex = dbo.columnExists('NCLINE', 'RESPONSIBLE_USER');
	
	IF @ex < 1
	BEGIN
		ALTER TABLE NCLINE ADD RESPONSIBLE_USER NVARCHAR(8);
	END;
	
	
	SET @ex = dbo.columnExists('NCLINE_HIST', 'RESPONSIBLE_USER');
	
	IF @ex < 1
	BEGIN
		ALTER TABLE NCLINE_HIST ADD RESPONSIBLE_USER NVARCHAR(8);
	END;
	
	
	
	
	-- Updating NC_TYPE_EXT and NC_TYPE_EXT_HIST table --
	
	SET @ex = dbo.columnExists('NC_TYPE_EXT', 'VALIDATE_RESPONSIBLE_USER');
	
	IF @ex < 1
	BEGIN
		ALTER TABLE NC_TYPE_EXT ADD VALIDATE_RESPONSIBLE_USER NVARCHAR(1) NOT NULL DEFAULT 'O';
	END;
	
	SET @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'VALIDATE_RESPONSIBLE_USER');
	
	IF @ex < 1
	BEGIN
		ALTER TABLE NC_TYPE_EXT_HIST ADD VALIDATE_RESPONSIBLE_USER NVARCHAR(1) NOT NULL DEFAULT 'O';
	END;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
