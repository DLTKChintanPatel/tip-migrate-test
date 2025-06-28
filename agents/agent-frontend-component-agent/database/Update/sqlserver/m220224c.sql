/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/24/2022
   versions: 10.0.0.17
      issue: TWJ-7591
       desc: Added SAP inerface option for all existing business unit
*/



DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220224c'


DECLARE @ServiceType NVARCHAR(25) = 'SAP';
DECLARE @InterfaceOption NVARCHAR(MAX) = '{"TSAPOptions.Data": {}}';
DECLARE @BusinessUnitCursor CURSOR;
DECLARE @BusinessUnit NVARCHAR(3);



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
	
	SET @BusinessUnitCursor = CURSOR FOR
	select DISTINCT BUSINESS_UNIT FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = @ServiceType
	OPEN @BusinessUnitCursor
	FETCH NEXT FROM @BusinessUnitCursor INTO @BusinessUnit	
	WHILE @@FETCH_STATUS = 0
	BEGIN
	
		BEGIN
			  DECLARE @AGENT_OPTION_PK NUMERIC(10,0)
			  
				BEGIN
					
				  --AGENT OPTIONS
				  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED)
					VALUES(@InterfaceOption, 'system', getdate());

				  SELECT  @AGENT_OPTION_PK= MAX(AGENT_OPTIONS_PK) from G_AGENT_OPTIONS
				  
				 
				  UPDATE G_AGENT_STATUS SET INTERFACE_OPTIONS_PK = @AGENT_OPTION_PK where
       				AGENT_PK IN( Select AGENT_PK from G_AGENTS where SERVICE_TYPE = @ServiceType and  BUSINESS_UNIT = @BusinessUnit)
				  
				END
		END
		
		FETCH NEXT FROM @BusinessUnitCursor 
		INTO @BusinessUnit 
	END; 

	CLOSE @BusinessUnitCursor ;
	DEALLOCATE @BusinessUnitCursor;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
