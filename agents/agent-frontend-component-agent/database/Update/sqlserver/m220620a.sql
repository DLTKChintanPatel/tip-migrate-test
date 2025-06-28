/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/20/2022
   versions: 10.0.0.17
      issue: TWJ-7699
       desc: Add new column OPERATION_CODE in EXTERNAL_CLOCK_DATA table
*/

DECLARE @filename varchar(10)
select @filename = 'm220620a'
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
	SET @ex = dbo.columnExists('EXTERNAL_CLOCK_DATA', 'OPERATION_CODE');
	IF @ex < 1
	BEGIN
		ALTER TABLE EXTERNAL_CLOCK_DATA ADD OPERATION_CODE NVARCHAR(15);
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go