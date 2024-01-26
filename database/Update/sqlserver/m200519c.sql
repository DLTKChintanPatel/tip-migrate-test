/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Chintan
   date: 05/19/2020
   versions: 10.0.0.12
   issue: 41128
   desc: Rename column RESTRICT_ACCESS_AUDIT_TRAIL to ALLOW_ACCESS_AUDIT_TRAIL and RESTRICT_ACCESS_LABEL_PRINT to ALLOW_ACCESS_LABEL_PRINT and set "T" by default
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
DECLARE @ex int
select @filename = 'm200519c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	set @ex = dbo.columnExists('AC_SECURITY_GROUP_EXT', 'RESTRICT_ACCESS_AUDIT_TRAIL');
    
	if @ex = 1
	begin
	  IF COL_LENGTH('AC_SECURITY_GROUP_EXT','ALLOW_ACCESS_AUDIT_TRAIL') IS NULL
	    EXEC sp_rename 'AC_SECURITY_GROUP_EXT.RESTRICT_ACCESS_AUDIT_TRAIL', 'ALLOW_ACCESS_AUDIT_TRAIL', 'COLUMN';
	end
	
	set @ex = dbo.columnExists('AC_SECURITY_GROUP_EXT', 'RESTRICT_ACCESS_LABEL_PRINT');
    
	if @ex = 1
	begin
	  IF COL_LENGTH('AC_SECURITY_GROUP_EXT','ALLOW_ACCESS_LABEL_PRINT') IS NULL
	    EXEC sp_rename 'AC_SECURITY_GROUP_EXT.RESTRICT_ACCESS_LABEL_PRINT', 'ALLOW_ACCESS_LABEL_PRINT', 'COLUMN';
	end
end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200519c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	set @ex = dbo.columnExists('AC_SECURITY_GROUP_EXT', 'ALLOW_ACCESS_AUDIT_TRAIL');
    
	if @ex = 1
	begin
	  UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_AUDIT_TRAIL = 'D' WHERE ALLOW_ACCESS_AUDIT_TRAIL = 'T';
      UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_AUDIT_TRAIL = 'T' WHERE ALLOW_ACCESS_AUDIT_TRAIL = 'F';
      UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_AUDIT_TRAIL = 'F' WHERE ALLOW_ACCESS_AUDIT_TRAIL = 'D';
	  execute tipsp_RemoveDefault AC_SECURITY_GROUP_EXT, ALLOW_ACCESS_AUDIT_TRAIL;
	  ALTER TABLE AC_SECURITY_GROUP_EXT ADD DEFAULT 'T' FOR ALLOW_ACCESS_AUDIT_TRAIL;
	end
	
	set @ex = dbo.columnExists('AC_SECURITY_GROUP_EXT', 'ALLOW_ACCESS_LABEL_PRINT');
    
	if @ex = 1
	begin
	  UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_LABEL_PRINT = 'D' WHERE ALLOW_ACCESS_LABEL_PRINT = 'T';
      UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_LABEL_PRINT = 'T' WHERE ALLOW_ACCESS_LABEL_PRINT = 'F';
      UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_LABEL_PRINT = 'F' WHERE ALLOW_ACCESS_LABEL_PRINT = 'D';
	  execute tipsp_RemoveDefault AC_SECURITY_GROUP_EXT, ALLOW_ACCESS_LABEL_PRINT;
	  ALTER TABLE AC_SECURITY_GROUP_EXT ADD DEFAULT 'T' FOR ALLOW_ACCESS_LABEL_PRINT;
    end
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
