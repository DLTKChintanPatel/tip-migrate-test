/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/22/2022
   versions: 10.0.0.17
      issue: TWJ-8509
       desc: Increase Q_ORDER by 1 for NC in Q_TYPE_FIELDS to accomodate Responsible User after Reference Designator
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm221122b';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';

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
	
	BEGIN
		UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
		WHERE Q_TYPE = 'NC' AND Q_ORDER > 72;
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
