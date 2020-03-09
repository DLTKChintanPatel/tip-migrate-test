/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/03/2020
   versions: 
      issue: 
       desc: Add SN Assign outbound agent of DELTEK ERP for all existing business unit
*/

DECLARE @BusinessUnitCursor CURSOR;
	DECLARE @BusinessUnit NVARCHAR(3);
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
		

		   IF NOT EXISTS (SELECT * FROM G_AGENTS
							  WHERE BUSINESS_UNIT = @BusinessUnit AND SERVICE_TYPE = 'DELTEK' AND AGENT_TYPE = 'SNAssignOut')
			BEGIN

				INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE)   
				VALUES (@BusinessUnit, 'DELTEK', 'QATODELTEK', 'SNAssignOut');
		  

			  SELECT  @AGENT_PK= AGENT_PK from G_AGENTS WHERE BUSINESS_UNIT = @BusinessUnit AND SERVICE_TYPE = 'DELTEK' AND AGENT_TYPE = 'SNAssignOut'; 

			  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED)    
				VALUES('{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system', getdate()); 
	
			  SELECT  @AGENT_OPTION_PK= MAX(AGENT_OPTIONS_PK) from G_AGENT_OPTIONS  

			  SELECT @AGENT_SERVERS_PK = MAX(AGENT_SERVERS_PK) FROM G_AGENT_STATUS_V WHERE  INTERFACE_TYPE = 'QATODELTEK'
			  IF NOT EXISTS (SELECT @AGENT_SERVERS_PK) 
					BEGIN
					   SELECT @AGENT_SERVERS_PK = MAX(AGENT_SERVERS_PK) FROM G_AGENT_SERVERS
					END
			  ELSE
					BEGIN
					    RAISERROR('No Agent Server Found',1,1 );
					END
		  
			  SELECT @INTERFACE_OPTIONS_PK = MAX(INTERFACE_OPTIONS_PK) FROM G_AGENT_STATUS_V WHERE  INTERFACE_TYPE = 'QATODELTEK' 
			  IF NOT EXISTS (SELECT @INTERFACE_OPTIONS_PK)
			  		BEGIN
					  		INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED)    
							VALUES('{"TQAToDeltekOptions.Data":{"WebServiceURL":"","WSTokenUsername":"","WSTokenPassword":"","DeltekSystem":"","OrderPmtDispCode":"","DefaultPIDForAutoRI":"","HostProfileName":"","CompanyID":"","OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system', getdate());
							
							SELECT @INTERFACE_OPTIONS_PK = MAX(AGENT_OPTIONS_PK) from G_AGENT_OPTIONS
					END

			  INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) 
				VALUES (@AGENT_SERVERS_PK, @AGENT_PK, 'Stopped', @INTERFACE_OPTIONS_PK, @AGENT_OPTION_PK);
		   
			END;	  	  
		 
			
		  FETCH NEXT FROM @BusinessUnitCursor 
		  INTO @BusinessUnit 
		END; 

		CLOSE @BusinessUnitCursor ;
		DEALLOCATE @BusinessUnitCursor;
	END;
	

