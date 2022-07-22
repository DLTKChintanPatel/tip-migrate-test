/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/22/2022
   versions: 10.0.0.17
      issue: TWJ-7999
       desc: Updating all Business unit's Agent Server field properly.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220722b'
DECLARE @AgentServer NVARCHAR(64)

-- add or remove agent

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
				BEGIN
				
				  select TOP 1 @AgentServer = AGENT_SERVER  from G_AGENT_STATUS_V where BUSINESS_UNIT = @BusinessUnit and AGENT_STATUS = 'Active';
			  
				  IF @AgentServer IS NULL
				    BEGIN
						select TOP 1 @AgentServer = AGENT_SERVER from G_AGENT_STATUS_V where BUSINESS_UNIT = @BusinessUnit;
					END;
				  
				  IF @AgentServer IS NULL 
				    BEGIN
						SELECT @AgentServer = AGENT_SERVER  FROM G_AGENT_SERVERS WHERE AGENT_SERVERS_PK = (SELECT MIN(AGENT_SERVERS_PK) FROM G_AGENT_SERVERS);
					END;	
				  
				  IF @AgentServer IS NOT NULL
					BEGIN
						UPDATE G_BUSINESS_UNIT_EXT SET AGENT_SERVER = @AgentServer
						WHERE AGENT_SERVER IS NULL AND BUSINESS_UNIT = @BusinessUnit;
					END;
			   
				END	  	  
			 
				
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
