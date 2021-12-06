/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 23/09/2019
   versions: 
      issue: 
       desc: Add Material transaction outbound agent of Oracle ERP for all existing business unit
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190923a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
							  WHERE BUSINESS_UNIT = @BusinessUnit AND SERVICE_TYPE = 'ORACLE' AND AGENT_TYPE = 'MaterialTransactions')
			BEGIN

				INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE)
				VALUES (@BusinessUnit, 'ORACLE', 'QATOORACLE', 'MaterialTransactions');
		  

			  SELECT  @AGENT_PK=AGENT_PK from G_AGENTS WHERE BUSINESS_UNIT = @BusinessUnit AND SERVICE_TYPE = 'ORACLE' AND AGENT_TYPE = 'MaterialTransactions';

			  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED)
				VALUES('{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system', getdate());

			  SELECT  @AGENT_OPTION_PK= MAX(AGENT_OPTIONS_PK) from G_AGENT_OPTIONS
			  
			  SELECT @AGENT_SERVERS_PK = AGENT_SERVERS_PK FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'ORACLE' AND BUSINESS_UNIT = @BusinessUnit AND INTERFACE_TYPE = 'QATOORACLE' AND AGENT_TYPE = 'ASLOut'
		  		
			  if @AGENT_SERVERS_PK IS NULL
			  BEGIN
			    SELECT @AGENT_SERVERS_PK = MAX(AGENT_SERVERS_PK) FROM G_AGENT_SERVERS
			  END;

			  SELECT @INTERFACE_OPTIONS_PK = INTERFACE_OPTIONS_PK FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'ORACLE' AND BUSINESS_UNIT = @BusinessUnit AND INTERFACE_TYPE = 'QATOORACLE' AND AGENT_TYPE = 'ASLOut'


			  INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) 
				VALUES (@AGENT_SERVERS_PK, @AGENT_PK, 'Stopped', @INTERFACE_OPTIONS_PK, @AGENT_OPTION_PK);
		   
			END;	  	  
		 
			
		  FETCH NEXT FROM @BusinessUnitCursor 
		  INTO @BusinessUnit 
		END; 

		CLOSE @BusinessUnitCursor ;
		DEALLOCATE @BusinessUnitCursor;
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
























