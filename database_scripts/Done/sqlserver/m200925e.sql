/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 09/25/2020
   versions: 10.0.0.15
      issue: TWJ-1446
       desc: New column SPLIT_TO_NCNUMBER in Table NC_LINE and NC_LINE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200925e'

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

	set @ex = dbo.columnExists('NCLINE', 'SPLIT_TO_NCNUMBER');
	if @ex < 1
	begin
		ALTER TABLE NCLINE ADD SPLIT_TO_NCNUMBER NVARCHAR(10);
	end;

    set @ex = dbo.columnExists('NCLINE_HIST', 'SPLIT_TO_NCNUMBER');
	if @ex < 1
	begin
		ALTER TABLE NCLINE_HIST ADD SPLIT_TO_NCNUMBER NVARCHAR(10);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
