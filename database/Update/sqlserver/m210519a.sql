/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 05/19/2021
   versions: 10.0.0.16
   issue: TWJ-2265
   desc: Increase field size for SKIP_CHNG_REASON to 100 in RI_MASTER, RI_SKIP_LOT_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210519a'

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
	

	set @res = dbo.columnExists('RI_MASTER', 'SKIP_CHNG_REASON');
	if @res > 0
	begin
		ALTER TABLE RI_MASTER ALTER COLUMN SKIP_CHNG_REASON NVARCHAR(100);
	end;

    set @res = dbo.columnExists('RI_SKIP_LOT_HIST', 'SKIP_CHNG_REASON');
	if @res > 0
	begin
		ALTER TABLE RI_SKIP_LOT_HIST ALTER COLUMN SKIP_CHNG_REASON NVARCHAR(100);
	end;
	
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go