/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/04/2025
   versions: 10.19
      issue: 2360081, 2360731
       desc: Insert NC DISPOSITION POPUP (7) and NC PREDISPOSITION POPUP (13) Popup data in G_DLL_CODETYPES table
*/

DECLARE @filename varchar(10)
DECLARE @res int
SELECT @filename = 'm250404a'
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
		SELECT 7, 'Site Code', 1, 10, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = 'A' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN = 7
		);

        INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
		SELECT 8, 'Inspection Code', 1, 10, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = 'A' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN = 8
		);

        INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
		SELECT 14, 'Post Mortum Analysis', 5, 20, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = 'A' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN = 14
		);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO