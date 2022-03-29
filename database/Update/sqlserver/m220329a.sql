/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/29/2022
   versions: 10.0.0.17
      issue: TWJ-7745
       desc: Add new column OPERATION_HOURS in STG_ROUTE_CODE table
*/

DECLARE @filename varchar(10)
select @filename = 'm220329a'
DECLARE @res int

DECLARE @ex int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	SET @ex = dbo.columnExists('STG_ROUTE_CODE', 'OPERATION_HOURS');
	IF @ex < 1
	BEGIN
		ALTER TABLE STG_ROUTE_CODE ADD OPERATION_HOURS NUMERIC(10, 4);
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go