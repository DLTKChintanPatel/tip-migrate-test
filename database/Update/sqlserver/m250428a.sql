/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/28/2025
   versions: 10.19.2
      issue: 2290892
       desc: Add 'Which Contains' in Query builder for Asset Classification
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm250428a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.2';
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

		SELECT @cnt = count(1) FROM q_operation WHERE id = '458';
		if @cnt < 1
		BEGIN
			INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) 
			VALUES('458', 'TEXT_WHICH_CONTAINS', 'gtToolClass', 'col like ''%snip%''', 'text', 'T');
		END;
		
		-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO