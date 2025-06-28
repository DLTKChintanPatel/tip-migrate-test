/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 10/10/2024
   versions: 10.19
   issue: 2158035
   desc: Insert NC Customer Interface Popup data in G_DLL_FORMCODE_REL and G_DLL_CODETYPES tables
*/
DECLARE 
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o241010b';
    res := update_begin_step(filename, '10.19');
    IF res = 1 THEN
    BEGIN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    END;
    ELSE
        BEGIN
        dbms_output.put_line(concat('execute ', filename));
        -- ----------------------------------------------------------------------
        --            Put all SQL statements here
        -- ----------------------------------------------------------------------
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
		SELECT 34, ''End Category'', 8, 30, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=34
		)';
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
		SELECT 35, ''Class Code'', 4, 30, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=35
		)';
	
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
		SELECT 36, ''Defect Classification Code'', 4, 30, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=36
		)';
	
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 63, 34, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=63 AND GDFR.CODETYPE_SN=34
		)';
	
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 63, 35, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=63 AND GDFR.CODETYPE_SN=35
		)';
	
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 63, 36, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=63 AND GDFR.CODETYPE_SN=36
		)';
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        COMMIT;
        END;
    END IF;
END;
/
Exit;