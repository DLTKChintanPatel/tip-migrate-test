/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 11/04/2025
   versions: 10.19.7
      issue: TFS-2516521
       desc: Remove redundant columns from TCM tables (added in m250924a.sql)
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
DECLARE @cnt int
select @filename = 'm251104a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.7';
IF @res = 1
	BEGIN
		PRINT 'skipped ' + @filename
		RETURN
	END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	--TCM_INVENTORY_REQUALIFICATION
	set @cnt = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'REASON_FOR_ADJUSTMENT');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault TCM_INVENTORY_REQUALIFICATION, REASON_FOR_ADJUSTMENT;
    	ALTER TABLE TCM_INVENTORY_REQUALIFICATION DROP COLUMN REASON_FOR_ADJUSTMENT;
    end;


	--TCM_INVENTORY
	set @cnt = dbo.columnExists('TCM_INVENTORY', 'MECHANICAL_LIFE_MINUTES');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault TCM_INVENTORY, MECHANICAL_LIFE_MINUTES;
    	ALTER TABLE TCM_INVENTORY DROP COLUMN MECHANICAL_LIFE_MINUTES;
    end;



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO


if object_id('tipsp_RemoveDefault', 'P') is not null drop procedure tipsp_RemoveDefault;
go
