/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 10/10/2025
   versions: 10.19.7
      issue: 2482330
       desc: Update Q_FIELD TABLE FOR NEXT_OPERATION.
*/

DECLARE @filename VARCHAR(10);
DECLARE @res INT;
DECLARE @cnt int

SELECT @filename = 'm251030a';

EXECUTE @res = update_begin_step 
    @p_update_filename = @filename, 
    @p_version = '10.19.7';

IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    RETURN;
END
ELSE
BEGIN
    PRINT 'execute ' + @filename;

    -- ----------------------------------------------------------------------
    -- Put all SQL statements here
    -- ----------------------------------------------------------------------
	
	select @cnt = count(1) from Q_FIELD where ID = 1442
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1442, 'NEXT_OPERATION', 'SFE_TI_GROUP', 'text', 'SN_TRANS_HIST.NEXT_OPERATION');
 
	END;
	
    UPDATE Q_TYPE_FIELDS SET Q_FIELD_ID=1442 WHERE Q_TYPE='SFE_WO' AND Q_FIELD_ID = 198;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
