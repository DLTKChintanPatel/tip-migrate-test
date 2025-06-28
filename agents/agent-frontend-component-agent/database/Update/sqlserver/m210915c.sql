/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: njp
   date: 09/15/2021
   versions: 10.0.0.16
   issue: TWJ-6018
   desc: Add new DELTEK version
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
select @filename = 'm210915c'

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
		
		DECLARE @BusinessUnitCursor CURSOR;
		DECLARE @BusinessUnit NVARCHAR(3);
		BEGIN
			SET @BusinessUnitCursor = CURSOR FOR
			select DISTINCT BUSINESS_UNIT FROM  G_HOST_INFO;
			
			OPEN @BusinessUnitCursor 
			FETCH NEXT FROM @BusinessUnitCursor 
			INTO @BusinessUnit
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
			
				select @cnt = count(1) from G_HOST_INFO where MRP_TYPE = 'DELTEK' and MRP_VERSION = 'V8.0' and BUSINESS_UNIT = @BusinessUnit;
				if @cnt < 1
				BEGIN
					INSERT INTO G_HOST_INFO(MRP_TYPE, MRP_VERSION, BUSINESS_UNIT) VALUES ('DELTEK', 'V8.0', @BusinessUnit);
				End;
				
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