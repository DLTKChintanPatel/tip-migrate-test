/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis.
   date: 06/30/2021
   versions: 10.0.0.16
   issue: TWJ-1454
   desc: Fix SAP interface option for All businessUnit
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210630b'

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

        DELETE FROM G_HOST_INFO WHERE MRP_TYPE = 'SAP';
		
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
				INSERT INTO G_HOST_INFO(MRP_TYPE, MRP_VERSION, BUSINESS_UNIT) VALUES ('SAP', 'S/4 HANA - 1909 Cloud', @BusinessUnit);
				INSERT INTO G_HOST_INFO(MRP_TYPE, MRP_VERSION, BUSINESS_UNIT) VALUES ('SAP', 'ECC6.0-EhP7', @BusinessUnit);
				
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