/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/03/2024
   versions: 10.19
      issue: 2157998
       desc: Insert NC Create/Discrepancy Popup data in G_DLL_FORMS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm240903a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	
		INSERT INTO G_DLL_FORMS (DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID,
		  FORM_DESC, R_STATUS, WHO_MODIFIED, DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS,
		  APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, APPLIES_TO_PUR, 
		  APPLIES_TO_FLW, BUSINESS_UNIT, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES)
		SELECT '14' AS DLL_FORM_SN, 'Q' AS DLL_TYPE, 'ncpopup.dll' AS DLL_NAME, 
		'NC' AS MODULE, 'WPD' AS FORM_TYPE, '4' AS FORM_ID,
		'Nc Predisposition Popup(3)' AS FORM_DESC, 'A' AS R_STATUS,
		'system' AS WHO_MODIFIED, GetDate() AS DATE_MODIFIED,
		'F' AS APPLIES_TO_IDN, 'F' AS APPLIES_TO_DIS, 'F' AS APPLIES_TO_WCA,
		'T' AS APPLIES_TO_WPD, 'F' AS APPLIES_TO_WD, 'F' AS APPLIES_TO_WCL,
		'F' AS APPLIES_TO_PUR, 'F' AS APPLIES_TO_FLW, BU.BUSINESS_UNIT,
		'F' AS APPLIES_TO_EVAL, 'F' AS APPLIES_TO_COMP,
		'F' AS ALLOW_NESTED_CODES
		FROM G_BUSINESS_UNIT BU 
		WHERE BU.R_STATUS = 'A'
		AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMS GD WHERE GD.DLL_FORM_SN = 14 AND GD.BUSINESS_UNIT = BU.BUSINESS_UNIT);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go