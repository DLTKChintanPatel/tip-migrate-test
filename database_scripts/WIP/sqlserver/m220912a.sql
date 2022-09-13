/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/05/2022
   versions: 10.0.0.17
      issue: TWJ-8237
       desc: Updating G_AGENT_STATUS_V by adding  column ENABLE_AGENT
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220912a'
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
		GAO.DATE_REVISED,
		GAO.ENABLE_AGENT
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