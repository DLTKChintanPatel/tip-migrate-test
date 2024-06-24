/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 12/22/2023
   versions: 10.18
      issue: 2026479
       desc: Rename "Inspection Type" Q_FIELD to "Default Inspection Type".
			 Add "Default Inspection Type" quick find field for IP Inspection screen.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cnt int;

SELECT @filename = 'm231222a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
    UPDATE Q_FIELD SET DISPLAY_KEY = 'DEFAULT_INSPECTION_TYPE' WHERE ID = 518;
	
	SELECT @cnt = COUNT(*) FROM Q_TYPE_QUICKFIELD where Q_FIELD_ID = 518 and Q_TYPE = 'IP';
	if @cnt < 1
	BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
		VALUES ('IP', 518, 7, 'ipType', NULL, NULL);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
