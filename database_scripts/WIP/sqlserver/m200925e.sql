/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/25/2020
   versions: 10.0.0.15
      issue: TWJ-1582
       desc: Set default MATL_ALLOC_PROJECT_VALIDATE value in TCM_SETUP table
*/

DECLARE @filename NVARCHAR(10)
DECLARE @res int
select @filename = 'm200925e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
		  DECLARE @MAX_REVISION NUMERIC(10,0)
			SET @MAX_REVISION = (SELECT MAX(REVISION) FROM TCM_SETUP WHERE BUSINESS_UNIT = @BusinessUnit);
			IF (@MAX_REVISION IS NOT NULL)
				BEGIN
					UPDATE TCM_SETUP SET MATL_ALLOC_PROJECT_VALIDATE = 'T' 
						WHERE BUSINESS_UNIT = @BusinessUnit AND REVISION = @MAX_REVISION;
				END;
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