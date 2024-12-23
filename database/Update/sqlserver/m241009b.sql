/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/09/2024
   versions: 10.19
      issue: 1991478
       desc: Add new columns (CALIBRATION_SUPPLIER, SUPPRESS_ESCALATION_EMAIL) to tables (G_VENDOR, G_VENDOR_HIST)
       		 Update Query Paramter Language
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm241009b'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
		
		SET @cnt = dbo.columnExists('G_VENDOR', 'CALIBRATION_SUPPLIER');
		IF @cnt < 1
			BEGIN
				ALTER TABLE G_VENDOR ADD CALIBRATION_SUPPLIER  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
			END;
		
		SET @cnt = dbo.columnExists('G_VENDOR', 'SUPPRESS_ESCALATION_EMAIL');
		IF @cnt < 1
			BEGIN
				ALTER TABLE G_VENDOR ADD SUPPRESS_ESCALATION_EMAIL  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
			END;
		
		SET @cnt = dbo.columnExists('G_VENDOR_HIST', 'CALIBRATION_SUPPLIER');
		IF @cnt < 1
			BEGIN
				ALTER TABLE G_VENDOR_HIST ADD CALIBRATION_SUPPLIER  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
			END;
		
		SET @cnt = dbo.columnExists('G_VENDOR_HIST', 'SUPPRESS_ESCALATION_EMAIL');
		IF @cnt < 1
			BEGIN
				ALTER TABLE G_VENDOR_HIST ADD SUPPRESS_ESCALATION_EMAIL  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
			END;
		
		BEGIN
			UPDATE Q_FIELD SET DISPLAY_KEY='ASSET_MANUFACTURER' WHERE ID=322;
		END
		
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		execute update_end_step @p_update_filename = @filename;
	END
GO