/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 05/15/2025
    versions: 10.19.3
    issue: 1915369
    desc: Addding new columns LOCK_SURVEY_BY_FLD and SURVEY_BY_VALIDATE in the tables SR_SETUP and SR_SETUP_HIST.
*/

DECLARE
    filename           VARCHAR(10);
    res                NUMBER;
    column_not_exists  EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o250515a';
    res := update_begin_step(filename, '10.19.3');

    IF res = 1 THEN
        BEGIN
            DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
            RETURN;
        END;
    ELSE
        BEGIN
            DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));

            -- ----------------------------------------------------------------------
            -- Put all SQL statements here
            -- ----------------------------------------------------------------------

		
			EXECUTE IMMEDIATE 'ALTER TABLE SR_SETUP ADD LOCK_SURVEY_BY_FLD VARCHAR2(1) DEFAULT ''F''';
	
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE SR_SETUP SET LOCK_SURVEY_BY_FLD = ''F'' WHERE LOCK_SURVEY_BY_FLD IS NULL';
            EXCEPTION
                WHEN column_not_exists THEN
                    NULL;
            END;
			
			EXECUTE IMMEDIATE 'ALTER TABLE SR_SETUP ADD SURVEY_BY_VALIDATE VARCHAR2(1) DEFAULT ''O''';
			
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE SR_SETUP SET SURVEY_BY_VALIDATE = ''O'' WHERE SURVEY_BY_VALIDATE IS NULL';
            EXCEPTION
                WHEN column_not_exists THEN
                    NULL;
            END;
			
			
			
			EXECUTE IMMEDIATE 'ALTER TABLE SR_SETUP_HIST ADD LOCK_SURVEY_BY_FLD VARCHAR2(1) DEFAULT ''F''';
			
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE SR_SETUP_HIST SET LOCK_SURVEY_BY_FLD = ''F'' WHERE LOCK_SURVEY_BY_FLD IS NULL';
            EXCEPTION
                WHEN column_not_exists THEN
                    NULL;
            END;
			
			EXECUTE IMMEDIATE 'ALTER TABLE SR_SETUP_HIST ADD SURVEY_BY_VALIDATE VARCHAR2(1) DEFAULT ''O''';
			
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE SR_SETUP_HIST SET SURVEY_BY_VALIDATE = ''O'' WHERE SURVEY_BY_VALIDATE IS NULL';
            EXCEPTION
                WHEN column_not_exists THEN
                    NULL;
            END;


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