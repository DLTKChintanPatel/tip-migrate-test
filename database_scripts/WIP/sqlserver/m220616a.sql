/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2022
   versions: 10.0.0.17
      issue: TWJ-8091
       desc: Add new column IS_LOCKED in EXTERNAL_CLOCK_DATA table
*/

DECLARE @filename varchar(10)
select @filename = 'm220616a'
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
	SET @ex = dbo.columnExists('EXTERNAL_CLOCK_DATA', 'IS_LOCKED');
	IF @ex < 1
	BEGIN
		ALTER TABLE EXTERNAL_CLOCK_DATA ADD IS_LOCKED NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go