/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 12/26/2023
   versions: 10.18
      issue: 1914392
       desc: increases OPERATION_REMARKS field size to nvarchar(MAX)/clob in STG_ROUTE_CODE STG_WORK_ORDER_OPERATION_STEPS table
*/

DECLARE @filename varchar(10);
DECLARE @res int;

SELECT @filename = 'm231226d';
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

    IF (EXISTS( select * from sysobjects where name = 'STG_WORK_ORDER_OPERATION_STEPS') AND COL_LENGTH('STG_WORK_ORDER_OPERATION_STEPS','OPERATION_REMARKS') IS NOT NULL)
        Alter table STG_WORK_ORDER_OPERATION_STEPS alter column OPERATION_REMARKS nvarchar(MAX);

    IF (EXISTS( select * from sysobjects where name = 'STG_ROUTE_CODE') AND COL_LENGTH('STG_ROUTE_CODE','OPERATION_REMARKS') IS NOT NULL)
        Alter table STG_ROUTE_CODE alter column OPERATION_REMARKS nvarchar(MAX);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
