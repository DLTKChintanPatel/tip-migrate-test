/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: sd
       date: 06/23/2026
   versions: 10.20
      issue: 2676970
       desc: SFE Work Order Inspection Callboard performance - page-then-decorate indexes.
             SEPARATE follow-up file: m260612a already shipped in the C-GA / pilot release and the
             DB updater will not re-run it, so these two indexes (added after that release) must live
             in a new file to reach customers who already installed. These let the inspection /
             action-item and witness dashboard callboards SEEK only the page's work orders instead of
             scanning and aggregating the whole business unit. Definitions mirror the *.hbm.xml
             <database-object> entries.
*/

DECLARE @filename varchar(10);
DECLARE @res int;

SELECT @filename = 'm260623a';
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

	-- PAGE-THEN-DECORATE (inspection + action-item callboard): lets the query SEEK only the work
	-- orders on the call board / with open action items instead of scanning/aggregating the whole BU.
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS9' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
		CREATE INDEX G_WORK_ORDER_OPERATION_STEPS9 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, WORK_ORDER, R_STATUS, STEP_SN, GROUP_ID);

	-- PAGE-THEN-DECORATE (witness callboard): seek the witness-required work orders for the approval group.
	IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS10' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
		CREATE INDEX G_WORK_ORDER_OPERATION_STEPS10 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, OPERATION_STATUS, OPERATION_CODE, OPCODE_REVISION, WORK_ORDER);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
