/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date:12/12/2024
    versions: 10.19
    issue: 2210180
    desc: Updating OPCODE_REVISION of SN_TRANS_CURR and SN_TRANS_HIST tables to correct revision if it is 0.
*/

DECLARE @filename varchar(10);
DECLARE @res int;

SELECT @filename = 'm241212a';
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
	

	
	UPDATE SN_TRANS_CURR SET SN_TRANS_CURR.OPCODE_REVISION = COALESCE((SELECT TOP 1 gwoos.OPCODE_REVISION FROM G_WORK_ORDER_OPERATION_STEPS gwoos WHERE SN_TRANS_CURR.BUSINESS_UNIT = gwoos.BUSINESS_UNIT AND SN_TRANS_CURR.WORK_ORDER = gwoos.WORK_ORDER AND SN_TRANS_CURR.STEP_ORDER = gwoos.STEP_ORDER AND SN_TRANS_CURR.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB AND gwoos.OPCODE_REVISION IS NOT NULL ORDER BY gwoos.STEP_SN DESC),1) WHERE SN_TRANS_CURR.OPCODE_REVISION = 0;
	
	
	UPDATE SN_TRANS_HIST SET SN_TRANS_HIST.OPCODE_REVISION = COALESCE((SELECT TOP 1 gwoos.OPCODE_REVISION FROM G_WORK_ORDER_OPERATION_STEPS gwoos WHERE SN_TRANS_HIST.BUSINESS_UNIT = gwoos.BUSINESS_UNIT AND SN_TRANS_HIST.WORK_ORDER = gwoos.WORK_ORDER AND SN_TRANS_HIST.STEP_ORDER = gwoos.STEP_ORDER AND SN_TRANS_HIST.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB AND gwoos.OPCODE_REVISION IS NOT NULL ORDER BY gwoos.STEP_SN DESC),1) WHERE SN_TRANS_HIST.OPCODE_REVISION = 0;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
