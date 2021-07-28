/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 28/07/2021
   versions: WEB
      issue: 
       desc: Make MRP_VERSION of G_HOST_INFO to not nullable. 
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210728a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	if exists (select * from sysindexes where name = 'G_HOST_INFO001')
		DROP INDEX G_HOST_INFO.G_HOST_INFO001;

end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210728a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	ALTER TABLE G_HOST_INFO ALTER COLUMN MRP_VERSION nvarchar(50) NOT NULL
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210728a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

  if Not exists (select * from sysindexes where name = 'G_HOST_INFO001')
    CREATE UNIQUE INDEX G_HOST_INFO001 ON G_HOST_INFO (MRP_TYPE, MRP_VERSION, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
