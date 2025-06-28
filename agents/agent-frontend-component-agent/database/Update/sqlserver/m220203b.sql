/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/03/2022
   versions: 10.0.0.17
      issue: TWJ-6975
       desc: Update CA_LETTER from DEFAULT to LTACTION
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220203b'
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
		SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT
	OPEN @BusinessUnitCursor
	
	FETCH NEXT FROM @BusinessUnitCursor INTO @BusinessUnit
	WHILE @@FETCH_STATUS = 0
	BEGIN
		
		IF EXISTS (SELECT * FROM CA_LETTER WHERE BUSINESS_UNIT = @BusinessUnit AND CONFIG_NAME = 'LTACTION')
		BEGIN
			--Both 'DEFAULT' and 'LTACTION' is present, therefore delete DEFAULT
			DELETE FROM CA_LETTER WHERE BUSINESS_UNIT = @BusinessUnit AND CONFIG_NAME = 'DEFAULT';
		END
		ELSE
		BEGIN
			UPDATE CA_LETTER SET CONFIG_NAME = 'LTACTION' WHERE BUSINESS_UNIT = @BusinessUnit AND CONFIG_NAME = 'DEFAULT';
		END 
		
		FETCH NEXT FROM @BusinessUnitCursor INTO @BusinessUnit
	END;
	
	CLOSE @BusinessUnitCursor;
	DEALLOCATE @BusinessUnitCursor;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end

go
