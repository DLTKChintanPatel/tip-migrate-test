/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/19/2023
   versions: 10.0.0.17
      issue: TWJ-9534
       desc: Add PRINT_LABEL and LABEL_HEADER columns to G_UI_CUSTOM_RECORDS table
			 Add CAN_PRINT column to G_UI_RECORDS_TO_ELEMENTS table
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm230519c';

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
	SET @ex = dbo.columnExists('G_UI_CUSTOM_RECORDS', 'PRINT_LABEL');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_UI_CUSTOM_RECORDS ADD PRINT_LABEL NVARCHAR(1);
	END;
	
	SET @ex = dbo.columnExists('G_UI_CUSTOM_RECORDS', 'LABEL_HEADER');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_UI_CUSTOM_RECORDS ADD LABEL_HEADER NVARCHAR(100);
	END;
	
	SET @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'CAN_PRINT');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD CAN_PRINT NVARCHAR(1);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
