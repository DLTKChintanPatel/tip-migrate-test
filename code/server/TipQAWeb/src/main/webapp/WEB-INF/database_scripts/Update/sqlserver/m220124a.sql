/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/24/2022
   versions: 10.0.0.16
      issue: TWJ-7180
       desc: Remove agent type 'Manufacturing' for all business unit, service type 'DELTEK', interface type 'QATODELTEK'
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220124a'

DECLARE @ServiceType NVARCHAR(25) = 'DELTEK';
DECLARE @InterfaceType NVARCHAR(25) = 'QATODELTEK';
DECLARE @AgentType NVARCHAR(25) = 'Manufacturing';
DECLARE @BusinessUnitCursor CURSOR;
DECLARE @BusinessUnit NVARCHAR(3);

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	SET @BusinessUnitCursor = CURSOR FOR 
		SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT
	OPEN @BusinessUnitCursor
	
	FETCH NEXT FROM @BusinessUnitCursor INTO @BusinessUnit
	WHILE @@FETCH_STATUS = 0
	BEGIN
		DECLARE @AGENT_PK NUMERIC(9,0)
		DECLARE @AGENT_OPTION_PK NUMERIC(10,0)
		
		IF EXISTS (SELECT * FROM G_AGENTS WHERE BUSINESS_UNIT = @BusinessUnit AND SERVICE_TYPE = @ServiceType AND AGENT_TYPE = @AgentType AND INTERFACE_TYPE = @InterfaceType)
		BEGIN
			--Get Agent
			SELECT @AGENT_PK = AGENT_PK FROM G_AGENTS WHERE BUSINESS_UNIT = @BusinessUnit AND SERVICE_TYPE = @ServiceType AND AGENT_TYPE = @AgentType AND INTERFACE_TYPE = @InterfaceType;
			--Get Agent Option from Agent Status
			SELECT @AGENT_OPTION_PK = AGENT_OPTIONS_PK FROM G_AGENT_STATUS WHERE AGENT_PK = @AGENT_PK;
			
			--Delete Agent Status, Agent Option, Agent
			DELETE FROM G_AGENT_STATUS WHERE AGENT_PK = @AGENT_PK;
			DELETE FROM G_AGENT_OPTIONS WHERE AGENT_OPTIONS_PK = @AGENT_OPTION_PK;
			DELETE FROM G_AGENTS WHERE AGENT_PK = @AGENT_PK;
		END
		
		FETCH NEXT FROM @BusinessUnitCursor INTO @BusinessUnit
	END;
	
	CLOSE @BusinessUnitCursor;
	DEALLOCATE @BusinessUnitCursor;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
