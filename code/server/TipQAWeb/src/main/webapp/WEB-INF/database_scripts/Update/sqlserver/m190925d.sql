/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/25/2019
    versions: 10.0.0.6	
      issue: 
       desc: Remove default constraints and make HOST_MRP_TYPE nullable 
*/

if object_id('tipsp_RemoveDefault', 'P') is not null drop procedure tipsp_RemoveDefault;

go

create procedure tipsp_RemoveDefault
	@TableName nvarchar(50),
	@ColumnName nvarchar(50)
as
	set NOCOUNT on;
	declare @Command nvarchar(1000);

	select @Command = 'alter table ' + @TableName + ' drop constraint ' + d.name + '; '
	from sys.tables t
		join sys.default_constraints d
		on d.parent_object_id = t.object_id
		join sys.columns c
		on c.object_id = t.object_id
			and c.column_id = d.parent_column_id
	where t.name = @TableName
	and c.name = @ColumnName;

	exec sp_executesql @Command;
	WAITFOR DELAY '00:00:01';

go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190925d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	execute tipsp_RemoveDefault G_DEPARTMENTS, HOST_LAST_IMPORT_DATE;
	execute tipsp_RemoveDefault G_DEPARTMENTS, HOST_MRP_TYPE;
	
    ALTER TABLE G_DEPARTMENTS ALTER COLUMN HOST_MRP_TYPE nvarchar(20) NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	
	execute update_end_step @p_update_filename = @filename;
end
go
