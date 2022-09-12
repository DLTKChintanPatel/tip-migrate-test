/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/12/2022
   versions: 10.0.0.17
      issue: TWJ-7739
       desc: Add new column WORK_CENTER in SPC_SESSION table
*/

DECLARE @filename varchar(10)
select @filename = 'm220912a'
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
	SET @ex = dbo.columnExists('SPC_SESSION', 'WORK_CENTER');
	IF @ex < 1
	BEGIN
		ALTER TABLE SPC_SESSION ADD WORK_CENTER NVARCHAR(30);
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go