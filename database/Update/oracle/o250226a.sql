/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 02/26/2025
   versions: 10.19
      issue: 2261283
       desc: set GAGE_VALIDATE, GT_COMM_REF_VALIDATE to 'O' for ACTIVATE_GT_FIELD_SECTION = 'F'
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
                'UPDATE NC_TYPE_HIST SET GAGE_VALIDATE = ''O'' WHERE ACTIVATE_GT_FIELD_SECTION = ''F''';
            EXCEPTION
                WHEN table_not_exists THEN NULL;
                WHEN column_not_exists THEN NULL;
            END;



             -- Update the GT_COMM_REF_VALIDATE field in NC_TYPE_EXT table
            BEGIN
            Execute Immediate
                'MERGE INTO NC_TYPE_EXT ext
                USING NC_TYPE nt
                ON (ext.BUSINESS_UNIT = nt.BUSINESS_UNIT AND ext.TYPE_CODE = nt.TYPE_CODE AND nt.ACTIVATE_GT_FIELD_SECTION = ''F'')
                WHEN MATCHED THEN 
                UPDATE SET ext.GT_COMM_REF_VALIDATE = ''O''';
            EXCEPTION
                WHEN table_not_exists THEN NULL;
                WHEN column_not_exists THEN NULL;
            END;

            -- Update the GT_COMM_REF_VALIDATE field in NC_TYPE_HIST_EXT table
            BEGIN
            Execute Immediate
                'MERGE INTO NC_TYPE_EXT_HIST ext
                USING NC_TYPE_HIST nt
                ON (ext.NC_TYPE_HIST_PK = nt.NC_TYPE_HIST_PK AND nt.ACTIVATE_GT_FIELD_SECTION = ''F'')
                WHEN MATCHED THEN
                UPDATE SET ext.GT_COMM_REF_VALIDATE = ''O''';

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