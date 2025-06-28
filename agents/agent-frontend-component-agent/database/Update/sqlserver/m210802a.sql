/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/02/2021
   versions: 10.0.0.16
      issue: TWJ-3411
       desc: Make MRP_VERSION field of G_HOST_INFO table to not nullable. 
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210802a'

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

	set @ex = dbo.indexExists('G_HOST_INFO', 'G_HOST_INFO001');
	if @ex > 0
	begin
		DROP INDEX G_HOST_INFO001 ON G_HOST_INFO;
	end;
	
	set @ex = dbo.indexExists('G_HOST_INFO', 'G_HOST_INFO002');
	if @ex > 0
	begin
		DROP INDEX G_HOST_INFO002 ON G_HOST_INFO;
	end;

	set @ex = dbo.columnExists('G_HOST_INFO', 'MRP_VERSION');
	if @ex > 0
	begin
		ALTER TABLE G_HOST_INFO ALTER COLUMN MRP_VERSION nvarchar(50) NOT NULL;
		CREATE UNIQUE INDEX G_HOST_INFO001 ON G_HOST_INFO (MRP_TYPE, MRP_VERSION, BUSINESS_UNIT);
		CREATE INDEX G_HOST_INFO002 ON G_HOST_INFO (MRP_VERSION, MRP_TYPE);
	end;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
