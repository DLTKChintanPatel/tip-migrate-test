/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 07/06/2023
   versions: 10.0.0.17
      issue: TWJ-10011
       desc: Remove Project Agent from DELTEK
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
DECLARE @AgentPkTable TABLE(AGENT_PK NUMERIC(10,0));
select @filename = 'm230706a'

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
	INSERT INTO @AgentPkTable  SELECT AGENT_PK FROM G_AGENTS WHERE AGENT_TYPE = 'Project' AND SERVICE_TYPE = 'DELTEK' AND INTERFACE_TYPE = 'DELTEKTOQA';
	
	DELETE FROM G_AGENT_STATUS WHERE AGENT_PK IN (SELECT AGENT_PK FROM @AgentPkTable);

	DELETE FROM G_AGENTS WHERE AGENT_PK IN ( SELECT AGENT_PK FROM @AgentPkTable);
		 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
