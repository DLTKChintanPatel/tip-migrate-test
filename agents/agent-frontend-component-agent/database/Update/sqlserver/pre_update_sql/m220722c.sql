/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 07/22/2022
   versions: WEB
      issue: TWJ-7999
       desc: Removing AGENT_SERVER Column.
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220722c'
DECLARE @ex int
DECLARE @ConstraintName varchar(1000)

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
  	
  	IF EXISTS(SELECT 1 FROM INFORMATION_SCHEMA.CONSTRAINT_COLUMN_USAGE where TABLE_NAME = 'G_AGENT_STATUS' AND COLUMN_NAME = 'AGENT_SERVERS_PK')
	BEGIN
		SELECT @ConstraintName = CONSTRAINT_NAME FROM INFORMATION_SCHEMA.CONSTRAINT_COLUMN_USAGE where TABLE_NAME = 'G_AGENT_STATUS' AND COLUMN_NAME = 'AGENT_SERVERS_PK';
		EXEC('ALTER TABLE G_AGENT_STATUS DROP CONSTRAINT ' + @ConstraintName);
	END;

	set @ex = dbo.columnExists('G_AGENT_STATUS', 'AGENT_SERVERS_PK');
	if @ex > 0
	begin
		alter table G_AGENT_STATUS drop column AGENT_SERVERS_PK;
	end;
  	
	drop view G_AGENT_STATUS_V;

	if Not exists (select * from sysobjects where name = 'G_AGENT_STATUS_V')
    EXECUTE('create view G_AGENT_STATUS_V as select
		GAS.AGENT_STATUS_PK,
		GAS.AGENT_PK,
		GA.BUSINESS_UNIT,
		GA.SERVICE_TYPE,
		GA.INTERFACE_TYPE,
		GA.AGENT_TYPE,
		GAS.AGENT_STATUS,
		GAS.NEXT_START_TIME,
		GAS.LAST_RUN_TIME,
		GAS.INTERFACE_OPTIONS_PK,
		GA2.AGENT_OPTIONS as INTERFACE_OPTIONS,
		GAS.AGENT_OPTIONS_PK,
		GAO.AGENT_OPTIONS,
		GAO.REVISED_BY,
		GAO.DATE_REVISED
	from
		G_AGENT_STATUS GAS
	left outer join G_AGENT_OPTIONS GAO on
		GAO.AGENT_OPTIONS_PK = GAS.AGENT_OPTIONS_PK left outer join G_AGENT_OPTIONS GA2 on GA2.AGENT_OPTIONS_PK = GAS.INTERFACE_OPTIONS_PK 
	left outer join G_AGENTS GA on GA.AGENT_PK = GAS.AGENT_PK');
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go