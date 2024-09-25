/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/17/2024
   versions: 10.19
      issue: 2158014
       desc: Insert NC Closure Popup(4) data in G_DLL_FORMCODE_REL and G_DLL_CODETYPES tables
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
BEGIN
	filename := 'o240917a-wip';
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
                SELECT 3, ''Test Type'', 1, 30, BU.BUSINESS_UNIT
                FROM G_BUSINESS_UNIT BU
                WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
                    SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=3
                )';

            EXECUTE IMMEDIATE 'INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
                SELECT 4, ''Activity'', 1, 30, BU.BUSINESS_UNIT
                FROM G_BUSINESS_UNIT BU
                WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
                    SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=4
                )';
        
            EXECUTE IMMEDIATE 'INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
                SELECT 5, ''Temperature'', 1, 30, BU.BUSINESS_UNIT
                FROM G_BUSINESS_UNIT BU
                WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
                    SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=5
                )';
        
            EXECUTE IMMEDIATE 'INSERT INTO G_DLL_CODETYPES (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT)
                SELECT 6, ''Fault Corrected'', 1, 30, BU.BUSINESS_UNIT
                FROM G_BUSINESS_UNIT BU
                WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
                    SELECT 1 FROM G_DLL_CODETYPES GDC WHERE GDC.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDC.CODETYPE_SN=6
                )';


        
            EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
                SELECT 31, 3, BU.BUSINESS_UNIT
                FROM G_BUSINESS_UNIT BU
                WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
                    SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=31 AND GDFR.CODETYPE_SN=3
                )';
        
            EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
                SELECT 31, 4, BU.BUSINESS_UNIT
                FROM G_BUSINESS_UNIT BU
                WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
                    SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=31 AND GDFR.CODETYPE_SN=4
                )';
        
            EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
                SELECT 31, 5, BU.BUSINESS_UNIT
                FROM G_BUSINESS_UNIT BU
                WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
                    SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=31 AND GDFR.CODETYPE_SN=5
                )';
        
            EXECUTE IMMEDIATE 'INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT)
                SELECT 31, 6, BU.BUSINESS_UNIT
                FROM G_BUSINESS_UNIT BU
                WHERE BU.R_STATUS = ''A'' AND NOT EXISTS (
                    SELECT 1 FROM G_DLL_FORMCODE_REL GDFR WHERE GDFR.BUSINESS_UNIT = BU.BUSINESS_UNIT AND GDFR.DLL_FORM_SN=31 AND GDFR.CODETYPE_SN=6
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