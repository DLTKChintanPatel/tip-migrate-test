/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/16/2021
   versions: WEB
      issue: TWJ-5932
       desc: Delete Default Criteria for Master Business Unit.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @nextIdFromZnext int;
DECLARE @buCursor CURSOR;
DECLARE @businessUnit NVARCHAR(12);

select @filename = 'm211001x'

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
			SELECT DISTINCT BU.BUSINESS_UNIT FROM G_BUSINESS_UNIT BU JOIN GT_CAL_CRITERIA GT ON BU.BUSINESS_UNIT = GT.BUSINESS_UNIT AND GT.CRIT_CODE = 'DFLT' AND BU.BU_IS_MASTER_BU = 'T';
		OPEN @buCursor 
			FETCH NEXT FROM @buCursor 
			INTO @businessUnit
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
				DELETE FROM GT_CAL_CRITERIA WHERE BUSINESS_UNIT = @businessUnit AND CRIT_CODE = 'DFLT'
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
