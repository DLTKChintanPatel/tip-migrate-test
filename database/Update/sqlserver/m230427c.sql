/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 27/04/2023
   versions: 10.0.0.17
      issue: TWJ-8751
       desc: 
	   Add new column ADDITIONAL_PROPERTIES to Q_SAVED_QUERY table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ex int;
select @filename = 'm230427c'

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

	set @cnt = dbo.columnExists('Q_SAVED_QUERY', 'ADDITIONAL_PROPERTIES');
	if @cnt < 1
	begin
		ALTER TABLE Q_SAVED_QUERY ADD ADDITIONAL_PROPERTIES NVARCHAR(MAX) NULL;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
