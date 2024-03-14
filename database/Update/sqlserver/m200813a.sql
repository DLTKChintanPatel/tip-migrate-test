/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/13/2020
   versions: 10.0.0.14
      issue: TWJ-847
       desc: Add Owner Field in NONCONFORM and CORRECT table.
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200813a'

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
	set @ex = dbo.columnExists('NONCONFORM', 'OWNER');
	if @ex < 1
	begin
		ALTER TABLE NONCONFORM ADD OWNER nvarchar(8);
	end;

	set @ex = dbo.columnExists('NONCONFORM_HIST', 'OWNER');
	if @ex < 1
	begin
		ALTER TABLE NONCONFORM_HIST ADD OWNER nvarchar(8);
	end;
	
	set @ex = dbo.columnExists('CORRECT', 'OWNER');
	if @ex < 1
	begin
		ALTER TABLE CORRECT ADD OWNER nvarchar(8);
	end;

	set @ex = dbo.columnExists('CORRECT_HIST', 'OWNER');
	if @ex < 1
	begin
		ALTER TABLE CORRECT_HIST ADD OWNER nvarchar(8);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
