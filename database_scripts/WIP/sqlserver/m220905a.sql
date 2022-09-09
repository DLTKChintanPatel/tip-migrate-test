/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/05/2022
   versions: 10.0.0.17
      issue: TWJ-8237
       desc: 1. Add new column INTERFACE_AGENT_ADMINSTRATOR in AC_PWADMIN table
             2. Add new column ENABLE_AGENT in G_AGENT_OPTIONS table
*/

DECLARE @filename varchar(10)
select @filename = 'm220905a'
DECLARE @res int

DECLARE @ex int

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
	SET @ex = dbo.columnExists('AC_PWADMIN', 'INTERFACE_AGENT_ADMINSTRATOR');
	IF @ex < 1
	BEGIN
		ALTER TABLE AC_PWADMIN ADD INTERFACE_AGENT_ADMINSTRATOR NVARCHAR(1) DEFAULT ('F') WITH VALUES;
	END;

	SET @ex = dbo.columnExists('G_AGENT_OPTIONS', 'ENABLE_AGENT');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_AGENT_OPTIONS ADD ENABLE_AGENT NVARCHAR(1) DEFAULT ('T') WITH VALUES;
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go