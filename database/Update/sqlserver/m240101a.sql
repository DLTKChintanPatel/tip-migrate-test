/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 01/01/2024
   versions: 10.18
      issue: 1917754
       desc: Update template for 'text' Operation group in Q_OPERATION Table
*/

DECLARE @filename varchar(10);
DECLARE @res int;

SELECT @filename = 'm240101a';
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

    IF (EXISTS( select * from sysobjects where name = 'Q_OPERATION') AND COL_LENGTH('Q_OPERATION','Q_OP_GROUP_NAME') IS NOT NULL AND COL_LENGTH('Q_OPERATION','DISPLAY_KEY') IS NOT NULL AND COL_LENGTH('Q_OPERATION','TEMPLATE') IS NOT NULL)
        update Q_OPERATION set TEMPLATE = '(col is not null and col != '''')' where Q_OP_GROUP_NAME = 'text' and DISPLAY_KEY = 'WHICH_IS_NOT_BLANK';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
