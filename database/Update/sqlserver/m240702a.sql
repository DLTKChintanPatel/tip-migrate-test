/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 07/02/2024
   versions: 10.19
      issue: 1914674
       desc: add RECEIPT_NUM column in RI_RECORD and RI_RECORD_AUDIT
       		 add RECEIPT_NUMBER field in QB
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm240702a'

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
		
		-- add column in RI_RECORD
		SET @cnt = dbo.columnExists('RI_RECORD', 'RECEIPT_NUM');
		IF @cnt < 1
		BEGIN
			ALTER TABLE RI_RECORD ADD RECEIPT_NUM  NVARCHAR(20);
		END;
		-- add column in RI_RECORD_AUDIT
		SET @cnt = dbo.columnExists('RI_RECORD_AUDIT', 'RECEIPT_NUM');
		IF @cnt < 1
		BEGIN
			ALTER TABLE RI_RECORD_AUDIT ADD RECEIPT_NUM  NVARCHAR(20);
		END;
		-- update query builder
		SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1433;
        IF @cnt < 1
        BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(1433, 'RECEIPT_NUMBER', 'RI_INFO_GROUP', 'text', 'RI_RECORD.RECEIPT_NUM');
        END;
		SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 1433 and Q_TYPE = 'RI';
        IF @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('RI', 1433, 502, 'RI_INFO_GROUP', 'text');
        END;
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		execute update_end_step @p_update_filename = @filename;
	END
GO