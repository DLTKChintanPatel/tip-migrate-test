/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: mm/dd/2021
   versions: 10.0.0.16
      issue: TWJ-6080
       desc: Added new column SEND_LABOR_CHARGING_DATA_EXT in G_BUSINESS_UNIT_EXT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm21mmddx'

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
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SEND_LABOR_CHARGING_DATA_EXT');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SEND_LABOR_CHARGING_DATA_EXT nvarchar(1) DEFAULT 'F' WITH VALUES NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go