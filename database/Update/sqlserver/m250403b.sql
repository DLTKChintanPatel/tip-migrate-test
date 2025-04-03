/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/03/2025
   versions: 10.19
      issue: 2360081 
       desc: ADD G_DLL_FORMCODE_REL for NC Predisposition Popup (9)
*/

DECLARE @filename NVARCHAR(10);
DECLARE @res INT;

SELECT @filename = 'm250403b';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;
ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

		INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 40, 14, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = 'A' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=40 AND GDFR.CODETYPE_SN=14
		);

		INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 33, 7, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = 'A' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=33 AND GDFR.CODETYPE_SN=7
		);

		INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 33, 8, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = 'A' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=33 AND GDFR.CODETYPE_SN=8
		);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
