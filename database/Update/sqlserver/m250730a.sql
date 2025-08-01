/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 07/30/2025
   versions: 10.19.5
      issue: 2009115
       desc: Add 'Which Is Not Blank' in Quick Find and Query builder for Transaction Status
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm250730a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.5';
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

		SELECT @cnt = count(1) FROM q_operation WHERE id = '459';
		if @cnt < 1
		BEGIN
			INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) 
			VALUES('459', 'WHICH_IS_NOT_BLANK', 'inOut', '(col is not null and col != '''')', 'text', 'F');
		END;
		
		-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO