/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/06/2020
   versions: 10.0.0.14
      issue: TWJ-791
       desc: Add all missing inbound agent for DELTEK ERP
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200806a'


DECLARE @ServiceType NVARCHAR(25) = 'DELTEK';
DECLARE @InterfaceType NVARCHAR(25) = 'DELTEKTOQA';
DECLARE @AgentOption NVARCHAR(MAX) = 	'{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}';
DECLARE @InterfaceOption NVARCHAR(MAX) = '{"TDeltekToQAOptions.Data":{"StartDate":"","RevisionControl":false,"UnitOfMeasureControl":false,"SiteCodeUFR":"","SubstitutePartNumber":"","POLineTypes":"","ActivateWorkOrderPickList":false,"Organizations":[],"NLCharsForOrgFilter":0,"Warehouses":[],"ActivateLoginCP":false,"ActivateCPADMIN":false,"ActivateSecurityGroup":false,"LoginIDLength":0,"HostProfileName":"","CompanyID":"","OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}';
DECLARE @AgentNameTable TABLE(AGENT_NAME NVARCHAR(25));
DECLARE @AgentNameCursor CURSOR;
DECLARE @AgentType NVARCHAR(25);
-- add or remove agent
INSERT INTO @AgentNameTable VALUES ('ASL'),( 'BOM'),( 'Commodity'),( 'Contract'),( 'Customer'),( 'Department'),( 'ItemMaster'),( 'Operation'),( 'Personnel'),( 'POClause'),( 'POLine'),( 'Receiver'),( 'Routing'),( 'SNAssign'),( 'Vendor'),( 'WorkCenter'),('WorkOrder');



execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	
	SET @AgentNameCursor = CURSOR FOR SELECT AGENT_NAME FROM @AgentNameTable
	OPEN @AgentNameCursor
	FETCH NEXT FROM @AgentNameCursor INTO @AgentType	
	WHILE @@FETCH_STATUS = 0
	BEGIN
		
		
		DECLARE @BusinessUnitCursor CURSOR;
		DECLARE @BusinessUnit NVARCHAR(3);
		---change below 4 variable only
		
		BEGIN
			SET @BusinessUnitCursor = CURSOR FOR
			select DISTINCT BUSINESS_UNIT FROM  G_BUSINESS_UNIT            

			OPEN @BusinessUnitCursor 
			FETCH NEXT FROM @BusinessUnitCursor 
			INTO @BusinessUnit

			WHILE @@FETCH_STATUS = 0
			BEGIN
			  DECLARE @AGENT_PK NUMERIC(9,0)
			  DECLARE @AGENT_OPTION_PK NUMERIC(10,0)
			  DECLARE @AGENT_SERVERS_PK NUMERIC(10,0)
			  DECLARE @INTERFACE_OPTIONS_PK NUMERIC(10,0)
			  
			  

			   IF NOT EXISTS (SELECT * FROM G_AGENTS WHERE BUSINESS_UNIT = @BusinessUnit 
						AND SERVICE_TYPE = @ServiceType AND AGENT_TYPE = @AgentType AND INTERFACE_TYPE = @InterfaceType)
				BEGIN

				  INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE)
				  VALUES (@BusinessUnit, @ServiceType, @InterfaceType, @AgentType);
			  
			
				  SELECT @AGENT_PK = AGENT_PK from G_AGENTS WHERE BUSINESS_UNIT = @BusinessUnit AND SERVICE_TYPE = @ServiceType AND AGENT_TYPE = @AgentType AND INTERFACE_TYPE = @InterfaceType;
				  
				  --AGENT OPTIONS
				  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED)
					VALUES(@AgentOption, 'system', getdate());

				  SELECT  @AGENT_OPTION_PK= MAX(AGENT_OPTIONS_PK) from G_AGENT_OPTIONS
				  
				  --AGENT SERVER
				  SELECT @AGENT_SERVERS_PK = MAX(AGENT_SERVERS_PK) FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = @ServiceType AND BUSINESS_UNIT = @BusinessUnit AND INTERFACE_TYPE = @InterfaceType
			  
				  if @AGENT_SERVERS_PK IS NULL
				  BEGIN
					SELECT @AGENT_SERVERS_PK = MAX(AGENT_SERVERS_PK) FROM G_AGENT_SERVERS
				  END;	
				  
				  --INTERFACE OPTIONS
				  SELECT @INTERFACE_OPTIONS_PK = MAX(INTERFACE_OPTIONS_PK) FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = @ServiceType AND BUSINESS_UNIT = @BusinessUnit AND INTERFACE_TYPE = @InterfaceType
				  
				  if @INTERFACE_OPTIONS_PK IS NULL
				  BEGIN
					INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES(@InterfaceOption, 'system', getdate());
					SELECT @INTERFACE_OPTIONS_PK= MAX(AGENT_OPTIONS_PK) from G_AGENT_OPTIONS
				  END;
				  
				  INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) 
					VALUES (@AGENT_SERVERS_PK, @AGENT_PK, 'Stopped', @INTERFACE_OPTIONS_PK, @AGENT_OPTION_PK);
			   
				END	  	  
			 
				
			  FETCH NEXT FROM @BusinessUnitCursor 
			  INTO @BusinessUnit 
			END; 

			CLOSE @BusinessUnitCursor ;
			DEALLOCATE @BusinessUnitCursor;
		END;
		
		FETCH NEXT FROM @AgentNameCursor 
		INTO @AgentType 
	END; 

	CLOSE @AgentNameCursor ;
	DEALLOCATE @AgentNameCursor;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
