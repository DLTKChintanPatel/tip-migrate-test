/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/03/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Added primary key constraint in G_BUSINESS_UNIT_EXT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210903a'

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
	set @ex = dbo.tableExists('G_BUSINESS_UNIT_EXT');
	if @ex = 1
	BEGIN
	
		if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_BUSINESS_UNIT_EXT')
		  ALTER TABLE G_BUSINESS_UNIT_EXT ADD CONSTRAINT G_BUSINESS_UNIT_EXT_PK PRIMARY KEY (G_BUSINESS_UNIT_PK);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
