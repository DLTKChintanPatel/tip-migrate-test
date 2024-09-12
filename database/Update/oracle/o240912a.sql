/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/12/2024
   versions: 10.19
      issue: 2214681
       desc: Insert NC Conclusion Popup data in G_DLL_FORMCODE_REL and G_DLL_CODETYPES tables
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
BEGIN
	filename := 'o240912a';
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
		SELECT CT.CODETYPE_SN, CT.CODE_NAME, 6, 40, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		CROSS JOIN ( 
			SELECT 16 AS CODETYPE_SN, ''Method Code'' AS CODE_NAME FROM DUAL
			UNION ALL
			SELECT 17 AS CODETYPE_SN, ''Result Code'' AS CODE_NAME FROM DUAL
			UNION ALL
			SELECT 18 AS CODETYPE_SN, ''Conclusion Code'' AS CODE_NAME FROM DUAL
			UNION ALL
			SELECT 19 AS CODETYPE_SN, ''Remedial Action Code'' AS CODE_NAME FROM DUAL
		) CT
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT)';
		
		EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
		SELECT 46, CT.CODETYPE_SN, BU.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT BU
		CROSS JOIN ( 
			SELECT 16 AS CODETYPE_SN FROM DUAL
			UNION ALL
			SELECT 17 AS CODETYPE_SN FROM DUAL
			UNION ALL
			SELECT 18 AS CODETYPE_SN FROM DUAL
			UNION ALL
			SELECT 19 AS CODETYPE_SN FROM DUAL
		) CT
		WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT)';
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