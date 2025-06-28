/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: ENOSIS
    date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-4619
      desc: Change data type of QUANTITY field of SFE_BATCH_RECORD and SFE_BATCH_RECORDS_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230522d'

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
	
	set @ex = dbo.columnExists('SFE_BATCH_RECORDS', 'QUANTITY');
	if @ex = 1
	begin
		ALTER TABLE SFE_BATCH_RECORDS ALTER COLUMN QUANTITY NUMERIC(14, 4);
	end;
	
	set @ex = dbo.columnExists('SFE_BATCH_RECORDS_HIST', 'QUANTITY');
	if @ex = 1
	begin
		ALTER TABLE SFE_BATCH_RECORDS_HIST ALTER COLUMN QUANTITY NUMERIC(14, 4);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
