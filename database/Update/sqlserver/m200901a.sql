/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: tab
   date: 09/01/2020
   versions: 10.0.0.15
   issue: TWJ-1010
   desc: Expand GT_MASTER.ACCURACY to 50 characters
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200901a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
		
	ALTER TABLE GT_MASTER ALTER COLUMN ACCURACY NVARCHAR(50) NULL;
	ALTER TABLE GT_MASTER_HIST ALTER COLUMN ACCURACY NVARCHAR(50) NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go