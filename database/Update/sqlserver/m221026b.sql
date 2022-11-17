/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/26/2022
   versions: 10.0.0.17
   issue: TWJ-8643
   desc:  Populate G_AGENT_LOG from G_AGENT_LOG_DETAIL and G_AGENT_LOG_HEADER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221026b'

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
  
  SET @ex = dbo.tableExists('G_AGENT_LOG');
  IF @ex > 0
  BEGIN
    SET @ex = dbo.tableExists('G_AGENT_LOG_HEADER');
    IF @ex > 0
    BEGIN
      SET @ex = dbo.tableExists('G_AGENT_LOG_DETAIL');
      IF @ex > 0
      BEGIN
        BEGIN   
            INSERT INTO G_AGENT_LOG (
                        LOG_DATE,
                        LOG_LEVEL,
                        LOG_TRACE,
                        LOG_ID_FOR_EACH_RUN,
                        SERVICE_TYPE,
                        PROCESS_TYPE,
                        AGENT_TYPE,
                        BUSINESS_UNIT )
          SELECT G_AGENT_LOG_DETAIL.LOG_DATE , 
          G_AGENT_LOG_DETAIL.LOG_LEVEL,
          G_AGENT_LOG_DETAIL.LOG_TRACE, 
          G_AGENT_LOG_DETAIL.LOG_ID,
          G_AGENT_LOG_HEADER.SERVICE_TYPE, 
          G_AGENT_LOG_HEADER.PROCESS_TYPE, 
          G_AGENT_LOG_HEADER.AGENT_TYPE,
          G_AGENT_LOG_HEADER.BUSINESS_UNIT 
          FROM G_AGENT_LOG_HEADER 
          INNER JOIN G_AGENT_LOG_DETAIL  
          ON G_AGENT_LOG_HEADER.LOG_ID = G_AGENT_LOG_DETAIL.LOG_ID 
        END
      END
    END
	END	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go