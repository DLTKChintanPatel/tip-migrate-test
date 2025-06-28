/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/19/2020
   versions: 10.0.0.14
      issue: TWJ-1084
       desc: Add Default Criteria for all Existing Busniess Unit
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200819a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	DECLARE @zNextId NUMERIC(10)
	BEGIN
		SET @BusinessUnitCursor = CURSOR FOR
		Select DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT

		OPEN @BusinessUnitCursor 
		FETCH NEXT FROM @BusinessUnitCursor 
		INTO @BusinessUnit

		WHILE @@FETCH_STATUS = 0
		BEGIN

		   IF NOT EXISTS (SELECT * FROM GT_CAL_CRITERIA
							  WHERE BUSINESS_UNIT = @BusinessUnit AND CRIT_CODE = 'DFLT')
			BEGIN
				SET @zNextId = (SELECT NEXT_ID + 1 FROM Z_NEXT_ID zni WHERE zni.TABLE_NAME = 'GT_CRITERIA' AND zni.BUSINESS_UNIT = @BusinessUnit AND zni.FIELD_NAME = 'CRIT_SN');
				
				if (@zNextId is null)
				begin
				  SET @zNextId = 1;
    			  INSERT INTO z_next_id (table_name, field_name, next_id, business_unit) values ('GT_CRITERIA', 'CRIT_SN', @zNextId, @businessUnit);
				end;  

				INSERT INTO GT_CAL_CRITERIA
				(CRIT_SN, TOOL_NUM, CRIT_CODE, CRIT_REV, CRIT_DESC, MEASUREMENT_REQ, ALW_NUM_VALUES, CRIT_DATE, WHO_MODIFIED, NEW_ARTICLE, CAL_ARTICLE, INST_MTSN, CRIT_CODE_ORDER, ATTACHMENT_GRP, BUSINESS_UNIT, PASS_FAIL_REQUIRED, APPLIES_TO_PM_NEW_ARTICLE, APPLIES_TO_PM_MONTHLY, APPLIES_TO_PM_QUARTERLY, APPLIES_TO_PM_SEMI_ANNUAL, APPLIES_TO_PM_ANNUAL, ATTACHMENT_GRP_TEMPLATE, APPLIES_TO_PM_WEEKLY, MEASUREMENT_TYPE, TOLERANCE_TYPE, PRELOAD_QTY_TYPE, ATTACHMENT_GRP_VIEWABLE, TOOL_NUMBERS_REQUIRED, MINIMUM_NUMBER_TOOLS_REQUIRED, ALLOW_ATTRIBUTE_SPECS, APPLIES_TO_PM_USES, APPLIES_TO_PM_INTERVALS, APPLIES_TO_PM_DAYS )
				VALUES(@zNextId, 'DFLT', 'DFLT', 1, 'Default', 'F', 'F', GETDATE(), 'system', 'T', 'T', 0 , 1, 0, @BusinessUnit, 'F', 'F', 'F', 'F', 'F', 'F', 0, 'F', 'A', 'T', 1, 0, 'F', 0, 'F', 'F', 'F', 'F');
		   
				UPDATE Z_NEXT_ID SET NEXT_ID = @zNextId WHERE TABLE_NAME = 'GT_CRITERIA' AND BUSINESS_UNIT = @BusinessUnit AND FIELD_NAME = 'CRIT_SN'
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