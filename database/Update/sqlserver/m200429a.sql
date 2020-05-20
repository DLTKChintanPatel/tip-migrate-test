/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: njp
       date: 04/29/2020
   versions: 10.0.0.12
      issue: 40548
       desc: Increse the size of a field
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ex int
select @filename = 'm200429a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	
	set @ex = dbo.columnExists('RI_MASTER', 'SKIP_CHNG_REASON');
	if @ex = 1
	begin
		ALTER TABLE RI_MASTER ALTER COLUMN SKIP_CHNG_REASON NVARCHAR(60);
	end;
	
	set @ex = dbo.columnExists('RI_SKIP_LOT_HIST', 'SKIP_CHNG_REASON');
	if @ex = 1
	begin
		ALTER TABLE RI_SKIP_LOT_HIST ALTER COLUMN SKIP_CHNG_REASON NVARCHAR(60);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
