/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 06/20/2023
   versions: WEB
      issue: TWJ-10231
       desc: Update G_HOST_TABLE_DATES table's value for INVENTORY agent from INVENTORY to INVENTORY_TRANSACTION 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @cnt1 int
select @filename = 'm230620a'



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
			select DISTINCT BUSINESS_UNIT FROM  G_BUSINESS_UNIT            

			OPEN @BusinessUnitCursor 
			FETCH NEXT FROM @BusinessUnitCursor 
			INTO @BusinessUnit

			WHILE @@FETCH_STATUS = 0
			BEGIN
				BEGIN
				
				  select @cnt = count(1) from G_HOST_TABLE_DATES 
					where TABLE_NAME  = 'INVENTORY' and BUSINESS_UNIT = @BusinessUnit;
					
				  select @cnt1 = count(1) from G_HOST_TABLE_DATES 
					where TABLE_NAME  = 'INVENTORY_TRANSACTION' and BUSINESS_UNIT = @BusinessUnit;
					
				  if @cnt > 0 and @cnt1 < 1
					BEGIN  
						UPDATE G_HOST_TABLE_DATES SET TABLE_NAME = 'INVENTORY_TRANSACTION' 
							WHERE TABLE_NAME  = 'INVENTORY' and BUSINESS_UNIT = @BusinessUnit;
					End;	  
			 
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
