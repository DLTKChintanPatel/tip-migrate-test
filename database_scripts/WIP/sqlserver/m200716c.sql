/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/07/2020
   versions: 10.0.0.14
      issue: TWJ-573
       desc: Add new column MRP_DISPOSITION_CODE in G_BUSINESS_UNIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200715c'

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

	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'MRP_DISPOSITION_CODE');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT ADD MRP_DISPOSITION_CODE NVARCHAR(10) NOT NULL DEFAULT 'Accept';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go