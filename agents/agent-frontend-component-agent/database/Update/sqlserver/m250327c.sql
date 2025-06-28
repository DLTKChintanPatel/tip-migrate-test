/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/27/2025
   versions: 10.19
      issue: 2348320
       desc: Update HOST_ORDER_NUMBER field length to 50.
*/

DECLARE @filename VARCHAR(10)
DECLARE @res INT
DECLARE @ex INT
SELECT  @filename = 'm250327c'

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
		SET @ex = dbo.columnExists('G_HOST_TRANS_DISP', 'HOST_ORDER_NUMBER');
		IF @ex = 1
		BEGIN
			ALTER TABLE G_HOST_TRANS_DISP ALTER COLUMN HOST_ORDER_NUMBER NVARCHAR(50);
		END;

		SET @ex = dbo.columnExists('RI_TRANSACT', 'HOST_ORDER_NUMBER');
		IF @ex = 1
		BEGIN
			ALTER TABLE RI_TRANSACT ALTER COLUMN HOST_ORDER_NUMBER NVARCHAR(50);
		END;
		
		SET @ex = dbo.columnExists('RI_TRANSACT_HIST', 'HOST_ORDER_NUMBER');
		IF @ex = 1
		BEGIN
			ALTER TABLE RI_TRANSACT_HIST ALTER COLUMN HOST_ORDER_NUMBER NVARCHAR(50);
		END;
		
		-- this field is used to populate HOST_ORDER_NUMBER when creating Material Allocation
		-- this field is only populated from UI
		SET @ex = dbo.columnExists('TCM_ALLOC_STAT', 'HOST_TRANSACTION_TYPE_ID');
		IF @ex = 1
		BEGIN
			ALTER TABLE TCM_ALLOC_STAT ALTER COLUMN HOST_TRANSACTION_TYPE_ID NVARCHAR(50);
		END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		execute update_end_step @p_update_filename = @filename;
	END
GO