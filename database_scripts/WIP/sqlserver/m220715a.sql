/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/15/2022
   versions: 10.0.0.17
      issue: TWJ-8055
       desc: Add new column WORK_ORDER in TCM_TRANSACTION table
*/

DECLARE @filename varchar(10)
select @filename = 'm220715a'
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
	SET @ex = dbo.columnExists('TCM_TRANSACTION', 'WORK_ORDER');
	IF @ex < 1
	BEGIN
		ALTER TABLE TCM_TRANSACTION ADD WORK_ORDER NVARCHAR(50) NULL;
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go