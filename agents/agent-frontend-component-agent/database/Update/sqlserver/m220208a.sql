/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: njp
   date: 02/08/2022
   versions: 10.0.0.17
   issue: TWJ-3503
   desc: Add new D365 version
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
select @filename = 'm220208a'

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
		BEGIN
			SET @BusinessUnitCursor = CURSOR FOR
			select DISTINCT BUSINESS_UNIT FROM  G_HOST_INFO;
			
			OPEN @BusinessUnitCursor 
			FETCH NEXT FROM @BusinessUnitCursor 
			INTO @BusinessUnit
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
			
				select @cnt = count(1) from G_HOST_INFO where MRP_TYPE = 'D365' and MRP_VERSION = 'Finance & Operations' and BUSINESS_UNIT = @BusinessUnit;
				if @cnt < 1
				BEGIN
					INSERT INTO G_HOST_INFO(MRP_TYPE, MRP_VERSION, BUSINESS_UNIT) VALUES ('D365', 'Finance & Operations', @BusinessUnit);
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