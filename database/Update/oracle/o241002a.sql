/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/02/2024
   versions: 10.19
      issue: 2244805
       desc: Insert data into G_DLL_FORMS table for Popup ID 79: NC Customer Interface PopUp(2)
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o241002a';
  res := update_begin_step(filename, '10.19');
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

		execute immediate
        'INSERT INTO G_DLL_FORMS (DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID,
		  FORM_DESC, R_STATUS, WHO_MODIFIED, DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS,
		  APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, APPLIES_TO_PUR, 
		  APPLIES_TO_FLW, BUSINESS_UNIT, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES)
		SELECT ''79'' AS DLL_FORM_SN, ''Q'' AS DLL_TYPE, ''ncpopup.dll'' AS DLL_NAME, 
		''NC'' AS MODULE, '''' AS FORM_TYPE, ''53'' AS FORM_ID,
		''NC Customer Interface PopUp(2)'' AS FORM_DESC, ''A'' AS R_STATUS,
		''system'' AS WHO_MODIFIED, SYSDATE AS DATE_MODIFIED,
		''F'' AS APPLIES_TO_IDN, ''F'' AS APPLIES_TO_DIS, ''T'' AS APPLIES_TO_WCA,
		''T'' AS APPLIES_TO_WPD, ''T'' AS APPLIES_TO_WD, ''T'' AS APPLIES_TO_WCL,
		''F'' AS APPLIES_TO_PUR, ''F'' AS APPLIES_TO_FLW, BU.BUSINESS_UNIT,
		''F'' AS APPLIES_TO_EVAL, ''F'' AS APPLIES_TO_COMP,
		''F'' AS ALLOW_NESTED_CODES
		FROM G_BUSINESS_UNIT BU 
		WHERE BU.R_STATUS = ''A''
		AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMS GD WHERE GD.DLL_FORM_SN = 79 AND GD.BUSINESS_UNIT = BU.BUSINESS_UNIT)';
	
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
