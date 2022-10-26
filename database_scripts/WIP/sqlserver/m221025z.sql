/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/25/2022
   versions: WEB
      issue: TWJ-8643
       desc: Insert Z_NEXT_ID for G_AGENT_LOG table for Child Business Unit and Stand alone business Unit.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @maxId int;
DECLARE @buCursor CURSOR;
DECLARE @businessUnit NVARCHAR(12);

select @filename = 'm221025z'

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
		  
	BEGIN
		SET @buCursor = CURSOR FOR
			select DISTINCT BUSINESS_UNIT FROM  G_BUSINESS_UNIT
		OPEN @buCursor 
			FETCH NEXT FROM @buCursor 
			INTO @businessUnit
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
                select @cnt = count(1) FROM Z_NEXT_ID WHERE BUSINESS_UNIT = @businessUnit AND TABLE_NAME = 'G_AGENT_LOG' AND FIELD_NAME = 'LOG_ID_FOR_EACH_RUN';
                if @cnt < 1 
                BEGIN
                    select @maxId = max(LOG_ID_FOR_EACH_RUN) FROM G_AGENT_LOG;
                    INSERT INTO Z_NEXT_ID
                    (TABLE_NAME, FIELD_NAME, NEXT_ID, BUSINESS_UNIT)
                    VALUES('G_AGENT_LOG', 'LOG_ID_FOR_EACH_RUN', @maxId, @businessUnit);
                End;
            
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
