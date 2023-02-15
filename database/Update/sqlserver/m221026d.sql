/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/26/2022
   versions: WEB
      issue: TWJ-8643
       desc: Insert Z_NEXT_ID for G_AGENT_LOG table for all Business Units
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @maxId int;
DECLARE @buCursor CURSOR;
DECLARE @businessUnit NVARCHAR(12);
DECLARE @ex int;
DECLARE @ex1 int;

select @filename = 'm221026d'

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

  SET @ex = dbo.tableExists('Z_NEXT_ID');
  SET @ex1 = dbo.tableExists('G_AGENT_LOG');
  IF @ex > 0 AND @ex1 > 0  
	BEGIN
		SET @buCursor = CURSOR FOR
			select DISTINCT BUSINESS_UNIT FROM  G_BUSINESS_UNIT
		OPEN @buCursor 
			FETCH NEXT FROM @buCursor 
			INTO @businessUnit
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
                select @maxId = COALESCE(max(LOG_ID_FOR_EACH_RUN), 0) FROM G_AGENT_LOG;
                select @cnt = count(1) FROM Z_NEXT_ID WHERE BUSINESS_UNIT = @businessUnit AND TABLE_NAME = 'G_AGENT_LOG' AND FIELD_NAME = 'LOG_ID_FOR_EACH_RUN';
                if @cnt < 1 
                  BEGIN
                      INSERT INTO Z_NEXT_ID
                      (TABLE_NAME, FIELD_NAME, NEXT_ID, BUSINESS_UNIT)
                      VALUES('G_AGENT_LOG', 'LOG_ID_FOR_EACH_RUN', @maxId, @businessUnit);
                  End;
                ELSE 
                  BEGIN
                    UPDATE Z_NEXT_ID Set NEXT_ID = @maxId WHERE BUSINESS_UNIT = @businessUnit AND TABLE_NAME = 'G_AGENT_LOG' AND FIELD_NAME = 'LOG_ID_FOR_EACH_RUN'; 
                  END
                FETCH NEXT FROM @buCursor 
                    INTO @businessUnit
			END
		CLOSE @buCursor ;
		DEALLOCATE @buCursor;
	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
