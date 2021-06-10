/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/DD/2021
   versions: 10.0.0.16
      issue: TWJ-2119
       desc: New column SPLIT_FROM_NCNUMBER in Table NC_LINE and NC_LINE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm2106DDa'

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

	set @ex = dbo.columnExists('NCLINE', 'SPLIT_FROM_NCNUMBER');
	if @ex < 1
	begin
		ALTER TABLE NCLINE ADD SPLIT_FROM_NCNUMBER NVARCHAR(10);
	end;

    set @ex = dbo.columnExists('NCLINE_HIST', 'SPLIT_FROM_NCNUMBER');
	if @ex < 1
	begin
		ALTER TABLE NCLINE_HIST ADD SPLIT_FROM_NCNUMBER NVARCHAR(10);
	end;
	
	set @ex = dbo.columnExists('NCLINE_D', 'SPLIT_FROM_NCNUMBER');
	if @ex < 1
	begin
		ALTER TABLE NCLINE_D ADD SPLIT_FROM_NCNUMBER NVARCHAR(10);
	end;

    set @ex = dbo.columnExists('NCLINE_D_HIST', 'SPLIT_FROM_NCNUMBER');
	if @ex < 1
	begin
		ALTER TABLE NCLINE_D_HIST ADD SPLIT_FROM_NCNUMBER NVARCHAR(10);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
