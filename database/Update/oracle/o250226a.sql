/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 02/26/2025
   versions: 10.19
      issue: 2261283
       desc: set GAGE_VALIDATE to 'O' for ACTIVATE_GT_FIELD_SECTION = 'F'
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);

BEGIN
	filename := 'o250226a';
	res := update_begin_step(filename, '10.19');
	IF res = 1 then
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

            -- Update the GAGE_VALIDATE field in NC_TYPE table
            BEGIN
            Execute Immediate
                'UPDATE NC_TYPE SET GAGE_VALIDATE = ''O'' WHERE ACTIVATE_GT_FIELD_SECTION = ''F''';
            EXCEPTION
                WHEN table_not_exists THEN NULL;
                WHEN column_not_exists THEN NULL;
            END;

            
            -- Update the GAGE_VALIDATE field in NC_TYPE_HIST table
            BEGIN
            Execute Immediate
                'MERGE INTO NC_TYPE_HIST ntHist
                USING (
                    SELECT TYPE_CODE, BUSINESS_UNIT, MAX(TYPE_REV) AS MAX_TYPE_REV
                    FROM NC_TYPE_HIST
                    GROUP BY TYPE_CODE, BUSINESS_UNIT
                ) sub
                ON (ntHist.TYPE_CODE = sub.TYPE_CODE
                    AND ntHist.BUSINESS_UNIT = sub.BUSINESS_UNIT
                    AND ntHist.TYPE_REV = sub.MAX_TYPE_REV
                    AND ntHist.ACTIVATE_GT_FIELD_SECTION = ''F'')
                WHEN MATCHED THEN
                UPDATE SET ntHist.GAGE_VALIDATE = ''O''';
            EXCEPTION
                WHEN table_not_exists THEN NULL;
                WHEN column_not_exists THEN NULL;
            END;
			
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			update_end_step(filename);
			commit;
		END;
	END If;
END;
/
Exit;