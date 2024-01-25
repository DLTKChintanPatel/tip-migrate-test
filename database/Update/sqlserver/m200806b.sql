/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/06/2020
   versions: 10.0.0.14
      issue: TWJ-162
       desc: Increase length of PREV_LEVEL for table RI_SAMP_LEVEL
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200806b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	ALTER TABLE RI_SAMP_LEVEL ALTER COLUMN PREV_LEVEL NVARCHAR(20);

	ALTER TABLE RI_SAMP_LEVEL_HIST ALTER COLUMN PREV_LEVEL NVARCHAR(20);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
