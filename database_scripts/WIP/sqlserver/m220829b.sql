/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/29/2022
   versions: 10.0.0.17
      issue: TWJ-7679
       desc: Added ORIG_BUSINESS_UNIT to NC_TYPE_TASK_PLAN_TEMPLATE
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm220829b';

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
	SET @ex = dbo.columnExists('NC_TYPE_TASK_PLAN_TEMPLATE', 'ORIG_BUSINESS_UNIT');
	
	IF @ex < 1
	BEGIN
		ALTER TABLE NC_TYPE_TASK_PLAN_TEMPLATE ADD ORIG_BUSINESS_UNIT NVARCHAR(3);
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
