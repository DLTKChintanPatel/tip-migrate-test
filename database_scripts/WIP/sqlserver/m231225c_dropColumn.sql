/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/11/2022
   versions: 10.0.0.17
      issue: TWJ-7641
       desc: Drop PART_NUMBER and PART_REVISION column from G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
             Drop index G_CHAR_MANAGEMENT001 and G_CHAR_MANAGEMENT_HIST001 from G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
             Create new index G_CHAR_MANAGEMENT001 and G_CHAR_MANAGEMENT_HIST001 in G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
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

DECLARE @filename varchar(15)
DECLARE @res int
DECLARE @ex int
select @filename = 'm-mis-drp-col-1'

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
  
  set @ex = dbo.columnExists('SN_SETUP', 'ALW_OVERCONSUM_WOPL_UPD_CONFIG');
	if @ex > 0
	begin
	  execute tipsp_RemoveDefault SN_SETUP, ALW_OVERCONSUM_WOPL_UPD_CONFIG;
	end;  
  
  set @ex = dbo.columnExists('SN_SETUP', 'ALW_OVERCONSUM_WOPL_UPD_CONFIG');
	if @ex > 0
	begin
		ALTER TABLE SN_SETUP DROP COLUMN ALW_OVERCONSUM_WOPL_UPD_CONFIG;
	end;

	


	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
