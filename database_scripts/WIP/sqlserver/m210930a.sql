/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/30/2021
   versions: WEB
      issue: TWJ-5637
       desc: Updating PARENT_BU for G_BUSINESS_UNIT which are null or empty
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @nextIdFromZnext int;
DECLARE @buCursor CURSOR;
DECLARE @businessUnit NVARCHAR(12);

select @filename = 'm210930a'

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
		  
	BEGIN
		SET @buCursor = CURSOR FOR
			select DISTINCT BUSINESS_UNIT FROM  G_BUSINESS_UNIT  WHERE PARENT_BU IS NULL OR PARENT_BU = ''
		OPEN @buCursor 
			FETCH NEXT FROM @buCursor 
			INTO @businessUnit
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
				
				UPDATE G_BUSINESS_UNIT
                SET
                PARENT_BU = @businessUnit
                WHERE
                BUSINESS_UNIT = @businessUnit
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
