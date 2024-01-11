/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/11/2024
   versions: 10.18
      issue: 2020073
       desc: change the data type of REASON_FOR_ADJUSTMENT column in TCM_INVENTORY_HIST table
*/

DECLARE @filename varchar(10);
DECLARE @res int;

SELECT @filename = 'm240111a';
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

    IF (EXISTS( select * from sysobjects where name = 'TCM_INVENTORY_HIST') AND COL_LENGTH('TCM_INVENTORY_HIST','REASON_FOR_ADJUSTMENT') IS NOT NULL)
        Alter table TCM_INVENTORY_HIST alter column REASON_FOR_ADJUSTMENT nvarchar(200);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
