/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 06/22/2021
   versions: 10.0.0.16
   issue: TWJ-5248
   desc: Change MSG column data type varchar to nvarchar(max) in MSG_JOB table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210622d'


execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	
	set @res = dbo.columnExists('MSG_JOB', 'MSG');
	if @res > 0
	begin
		ALTER TABLE MSG_JOB ALTER COLUMN MSG NVARCHAR(MAX) NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go