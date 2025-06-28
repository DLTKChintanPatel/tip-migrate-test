/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: TIP Engineering - Nikita P
       date: 10/09/2024
   versions: 10.19
      issue: 2170752
       desc: Delete REQ_DM_NUMBER column from CM_TYPE and CM_TYPE_HIST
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
select @filename = 'm241009a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	
	--CM_TYPE
	set @cnt = dbo.columnExists('CM_TYPE', 'REQ_DM_NUMBER');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault CM_TYPE, REQ_DM_NUMBER;
    	ALTER TABLE CM_TYPE DROP COLUMN REQ_DM_NUMBER;
    end;

	
	--CM_TYPE_HIST
	set @cnt = dbo.columnExists('CM_TYPE_HIST', 'REQ_DM_NUMBER');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault CM_TYPE_HIST, REQ_DM_NUMBER;
    	ALTER TABLE CM_TYPE_HIST DROP COLUMN REQ_DM_NUMBER;
    end;

    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO


if object_id('tipsp_RemoveDefault', 'P') is not null drop procedure tipsp_RemoveDefault;
go