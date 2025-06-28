/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/08/2024
   versions: 10.19
      issue: 2158036
       desc: Insert NC PREDISPOSITION POPUP (13) Popup data in G_DLL_FORMCODE_REL and G_DLL_CODETYPES tables
*/
DECLARE 
	filename varchar(10);
	res NUMBER;
BEGIN
	filename := 'o241008a';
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
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
        EXECUTE IMMEDIATE 'INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
		SELECT 32, ''Escape Type'', 3, 40, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=32
		)';

        
        
        EXECUTE IMMEDIATE 'INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
		SELECT 33, ''Department Responsible'', 10, 40, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=33
		)';

	
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 61, 32, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=61 AND GDFR.CODETYPE_SN=32
		)';
	
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 61, 33, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
			SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=61 AND GDFR.CODETYPE_SN=33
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
EXIT;