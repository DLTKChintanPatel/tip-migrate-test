/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: sd
       date: 06/12/2026
   versions: 10.20
      issue: 2676970
       desc: SFE Work Order Inspection Callboard performance. Indexes that target the measured
             bottleneck on the callboard "operations / Show Routing Steps" path:
             the latest-approved-step and MinStepSN GROUP BY aggregations over the large
             G_WORK_ORDER_OPERATION_STEPS table, plus the supporting G_WORK_ORDERS join and the
             latest-row SN_TRANS_CURR / SN_TRANS_HIST top-1 lookups. Index names follow each
             table's existing convention and mirror the *.hbm.xml <database-object> entries
             (trailing key columns, no INCLUDE, so the definition is identical on Oracle and SQL Server).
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

	-- BOTTLENECK: latest-approved-step lookup (MAX(STEP_SN) per GROUP_ID/BUSINESS_UNIT)
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS7' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
		CREATE INDEX G_WORK_ORDER_OPERATION_STEPS7 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, PLAN_APPROVAL_STATUS, GROUP_ID, STEP_SN, WORK_ORDER, AUDIT_TRAIL_REVISION);

	-- BOTTLENECK: MinStepSN lookup (MIN(STEP_SN) per operation step)
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS8' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
		CREATE INDEX G_WORK_ORDER_OPERATION_STEPS8 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, WORK_ORDER, STEP_SN);

	-- PAGE-THEN-DECORATE: lets the callboard query SEEK only the work orders on the call board
	-- (G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER IN (call board WOs)) instead of scanning/aggregating the
	-- whole business unit. This is the index that turns the ~155s callboard base query into ~0.4s.
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS9' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
		CREATE INDEX G_WORK_ORDER_OPERATION_STEPS9 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, WORK_ORDER, R_STATUS, STEP_SN, GROUP_ID);

	-- PAGE-THEN-DECORATE (witness dashboard): seek the witness-pending ('S') work orders instead of scanning
	-- the whole BU, for the SFE witness call board path.
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS10' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
		CREATE INDEX G_WORK_ORDER_OPERATION_STEPS10 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, OPERATION_STATUS, OPERATION_CODE, OPCODE_REVISION, WORK_ORDER);

	-- Work order join + AUDIT_TRAIL_REVISION comparison used by the latest-step subqueries
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'G_WORK_ORDERS008' AND object_id = OBJECT_ID('G_WORK_ORDERS'))
		CREATE INDEX G_WORK_ORDERS008 ON G_WORK_ORDERS (WORK_ORDER, BUSINESS_UNIT, AUDIT_TRAIL_REVISION);

	-- SNTransCurr: latest row per WORK_ORDER + BUSINESS_UNIT (OUTER APPLY top-1 over SN_TRANS_CURR)
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'SN_TRANS_CURR007' AND object_id = OBJECT_ID('SN_TRANS_CURR'))
		CREATE INDEX SN_TRANS_CURR007 ON SN_TRANS_CURR (WORK_ORDER, BUSINESS_UNIT, OPDATETIME DESC, LAST_OPERATION, STEP_ORDER, STEP_ORDER_SUB, NEXT_OPERATION_STEP_ORDER, NEXT_OPERATION_STEP_ORDER_SUB, NEXT_WORK_CENTER, NEXT_OPERATION);

	-- SNTransHist: latest row per WORK_ORDER + BUSINESS_UNIT (OUTER APPLY top-1 over SN_TRANS_HIST)
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'SNTRANSHIST012' AND object_id = OBJECT_ID('SN_TRANS_HIST'))
		CREATE INDEX SNTRANSHIST012 ON SN_TRANS_HIST (WORK_ORDER, BUSINESS_UNIT, OPDATETIME DESC, NEXT_OPERATION);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
