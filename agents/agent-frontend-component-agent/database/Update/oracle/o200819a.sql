/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/19/2020
   versions: 10.0.0.14
      issue: TWJ-1084
       desc: Add Default Criteria for all Existing Busniess Unit
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  zNextId NUMBER;
  BusinessUnit varchar2(3 char);
   
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
BEGIN
  filename := 'o200819a';
  res := update_begin_step(filename, '10.0.0.14');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  OPEN business_unit_cursor; 
	   LOOP 
	   FETCH business_unit_cursor into BusinessUnit; 
		  EXIT WHEN business_unit_cursor%notfound;    
		 
		DECLARE criteria_exists number := 0;
		BEGIN
		   	SELECT COUNT(*) INTO criteria_exists FROM GT_CAL_CRITERIA WHERE BUSINESS_UNIT = BusinessUnit AND CRIT_CODE = 'DFLT';      	
		    IF (criteria_exists = 0) THEN
				BEGIN
				  SELECT NEXT_ID + 1 INTO zNextId FROM Z_NEXT_ID zni 
				  WHERE zni.TABLE_NAME = 'GT_CRITERIA' AND zni.BUSINESS_UNIT = BusinessUnit AND zni.FIELD_NAME = 'CRIT_SN';
				EXCEPTION
                  WHEN NO_DATA_FOUND THEN
				  BEGIN 
		            INSERT INTO Z_NEXT_ID (BUSINESS_UNIT , FIELD_NAME , TABLE_NAME , NEXT_ID )
			          VALUES(BusinessUnit, 'CRIT_SN', 'GT_CRITERIA', '1');
			          zNextId := 1; 
				  END;	  
                END;					
			
			  	INSERT INTO GT_CAL_CRITERIA
				(CRIT_SN, TOOL_NUM, CRIT_CODE, CRIT_REV, CRIT_DESC, MEASUREMENT_REQ, ALW_NUM_VALUES, CRIT_DATE, WHO_MODIFIED, NEW_ARTICLE, CAL_ARTICLE, INST_MTSN, CRIT_CODE_ORDER, ATTACHMENT_GRP, BUSINESS_UNIT, PASS_FAIL_REQUIRED, APPLIES_TO_PM_NEW_ARTICLE, APPLIES_TO_PM_MONTHLY, APPLIES_TO_PM_QUARTERLY, APPLIES_TO_PM_SEMI_ANNUAL, APPLIES_TO_PM_ANNUAL, ATTACHMENT_GRP_TEMPLATE, APPLIES_TO_PM_WEEKLY, MEASUREMENT_TYPE, TOLERANCE_TYPE, PRELOAD_QTY_TYPE, ATTACHMENT_GRP_VIEWABLE, TOOL_NUMBERS_REQUIRED, MINIMUM_NUMBER_TOOLS_REQUIRED, ALLOW_ATTRIBUTE_SPECS, APPLIES_TO_PM_USES, APPLIES_TO_PM_INTERVALS, APPLIES_TO_PM_DAYS )
				VALUES(zNextId, 'DFLT', 'DFLT', 1, 'Default', 'F', 'F', SYSDATE, 'system', 'T', 'T', 0 , 1, 0, BusinessUnit, 'F', 'F', 'F', 'F', 'F', 'F', 0, 'F', 'A', 'T', 1, 0, 'F', 0, 'F', 'F', 'F', 'F');
			
				UPDATE Z_NEXT_ID SET NEXT_ID = zNextId WHERE TABLE_NAME = 'GT_CRITERIA' AND BUSINESS_UNIT = BusinessUnit AND FIELD_NAME = 'CRIT_SN';
		 	END IF;
		END;
	
	   END LOOP; 
	   CLOSE business_unit_cursor; 
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/

Exit;