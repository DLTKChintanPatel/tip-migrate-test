/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Milind Ghawale
   date: 11/25/2025
   versions: 10.20
   issue: 2288695
   desc: Add column NOTIFI_TEMPLT_ASSIGNED to APQ_TYPE_HIST table for task assignment email notifications.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm251125a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

    -- APQ_TYPE_HIST --
    set @ex = dbo.columnExists('APQ_TYPE_HIST', 'NOTIFI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
	  ALTER TABLE APQ_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
	  PRINT 'Column NOTIFI_TEMPLT_ASSIGNED added to APQ_TYPE_HIST'
	end
	else
	begin
	  PRINT 'Column NOTIFI_TEMPLT_ASSIGNED already exists in APQ_TYPE_HIST'
	end;

	-- ----------------------------------------------------------------------
	--			Log the mod - do not modify this procedure call
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
End
