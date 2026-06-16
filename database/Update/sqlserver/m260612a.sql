/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: sd
       date: 06/12/2026
   versions: 10.20
      issue: 2676970
       desc: SFE Work Order Inspection Callboard performance. Covering indexes that let the
             per-work-order aggregation lookups (SerialCounts, OpenNcCounts) and the
             latest-row-per-work-order lookups (SN_TRANS_CURR / SN_TRANS_HIST) be driven by
             index seeks instead of full-table GROUP BY / window scans. Index names follow each
             table's existing convention; definitions mirror the <database-object> entries added
             to the corresponding *.hbm.xml files (trailing key columns, no INCLUDE, so the
             definition is identical on Oracle and SQL Server).
*/

DECLARE @filename varchar(10);
DECLARE @res int;

SELECT @filename = 'm260612a';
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

	-- SerialCounts: COUNT(DISTINCT SERIALNUM) per WORK_ORDER + BUSINESS_UNIT
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'GSERIALASSIGN007' AND object_id = OBJECT_ID('G_SERIAL_ASSIGN'))
		CREATE INDEX GSERIALASSIGN007 ON G_SERIAL_ASSIGN (WORK_ORDER, BUSINESS_UNIT, SERIALNUM);

	-- OpenNcCounts: SUM(CASE NC_STATUS ...) per WORK_ORDER + BUSINESS_UNIT
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'NONCONFORM017' AND object_id = OBJECT_ID('NONCONFORM'))
		CREATE INDEX NONCONFORM017 ON NONCONFORM (WORK_ORDER, BUSINESS_UNIT, NC_STATUS);

	-- SNTransCurr: latest row per WORK_ORDER + BUSINESS_UNIT (ORDER BY OPDATETIME DESC).
	-- Trailing key columns (NOT INCLUDE) so the definition matches the hbm.xml database-object
	-- and is identical on Oracle and SQL Server.
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'SN_TRANS_CURR007' AND object_id = OBJECT_ID('SN_TRANS_CURR'))
		CREATE INDEX SN_TRANS_CURR007 ON SN_TRANS_CURR (WORK_ORDER, BUSINESS_UNIT, OPDATETIME DESC, LAST_OPERATION, STEP_ORDER, STEP_ORDER_SUB, NEXT_OPERATION_STEP_ORDER, NEXT_OPERATION_STEP_ORDER_SUB, NEXT_WORK_CENTER, NEXT_OPERATION);

	-- SNTransHist: latest row per WORK_ORDER + BUSINESS_UNIT (ORDER BY OPDATETIME DESC), covering NEXT_OPERATION
	-- as a trailing key column (NOT INCLUDE) so it matches the hbm.xml and Oracle definitions.
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'SNTRANSHIST012' AND object_id = OBJECT_ID('SN_TRANS_HIST'))
		CREATE INDEX SNTRANSHIST012 ON SN_TRANS_HIST (WORK_ORDER, BUSINESS_UNIT, OPDATETIME DESC, NEXT_OPERATION);

	-- Operation-step (WO Route / callboard) correlated aggregations ----------------
	-- IpCompletedQty: SUM over IP_RECORD per operation step
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IP_RECORD008' AND object_id = OBJECT_ID('IP_RECORD'))
		CREATE INDEX IP_RECORD008 ON IP_RECORD (WORK_ORDER, BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB);

	-- PrevFailedCount: COUNT over SN_TRANS_HIST per operation step (column is OPERATION)
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'SNTRANSHIST013' AND object_id = OBJECT_ID('SN_TRANS_HIST'))
		CREATE INDEX SNTRANSHIST013 ON SN_TRANS_HIST (WORK_ORDER, BUSINESS_UNIT, OPERATION, STEP_ORDER, STEP_ORDER_SUB);

	-- NonconformCounts / OpenNcCountsStep: aggregates over NONCONFORM per operation step
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'NONCONFORM018' AND object_id = OBJECT_ID('NONCONFORM'))
		CREATE INDEX NONCONFORM018 ON NONCONFORM (WORK_ORDER, BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
