/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/12/2024
   versions: 10.19
      issue: 2214681
       desc: Insert NC Conclusion Popup data in G_DLL_FORMCODE_REL and G_DLL_CODETYPES tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
SELECT @filename = 'm240912a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
	BEGIN
		PRINT 'skipped ' + @filename 
		RETURN
	END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
		INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
		SELECT CT.CODETYPE_SN, CT.CODE_NAME, 6, 40, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		CROSS JOIN (VALUES 
			(16, 'Method Code'),
			(17, 'Result Code'),
			(18, 'Conclusion Code'),
			(19, 'Remedial Action Code')
		) AS CT (CODETYPE_SN, CODE_NAME)
		WHERE BU.R_STATUS = 'A' AND NOT EXISTS (SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT);
		
		INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 46, CT.CODETYPE_SN, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		CROSS JOIN (VALUES (16), (17), (18), (19)) AS CT (CODETYPE_SN)
		WHERE BU.R_STATUS = 'A' AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT);
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO