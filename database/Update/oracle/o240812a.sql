/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 08/12/2024
   versions: 10.19
   issue: 2080260
   desc:  Set AQL = 0 if AQL is NULL for PLAN_CODE <> '%' or 'F' of IP_COMM_CRIT, IP_CRITERI, IP_CRITERI_HIST, RI_COMM_CRIT, RI_CRITERIA, IP_COMM_CRIT_HIST, RI_COMM_CRIT_HIST
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o240812a';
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
			--RI_COMM_CRIT
            BEGIN
                EXECUTE IMMEDIATE 'UPDATE RI_COMM_CRIT SET AQL = 0 WHERE AQL IS NULL AND PLAN_CODE NOT IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END;

			--RI_COMM_CRIT_HIST
            BEGIN
                EXECUTE IMMEDIATE 'UPDATE RI_COMM_CRIT_HIST SET AQL = 0 WHERE AQL IS NULL AND PLAN_CODE NOT IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END;

			--RI_CRITERIA
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE RI_CRITERIA SET AQL = 0 WHERE AQL IS NULL AND PLAN_CODE NOT IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 

			--IP_COMM_CRIT
            BEGIN
                EXECUTE IMMEDIATE 'UPDATE IP_COMM_CRIT SET AQL = 0 WHERE AQL IS NULL AND PLAN_CODE NOT IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 
			
			--IP_COMM_CRIT_HIST
            BEGIN
                EXECUTE IMMEDIATE 'UPDATE IP_COMM_CRIT_HIST SET AQL = 0 WHERE AQL IS NULL AND PLAN_CODE NOT IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 

			--IP_CRITERIA
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE IP_CRITERIA SET AQL = 0 WHERE AQL IS NULL AND PLAN_CODE NOT IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 

			--IP_CRITERIA_HIST
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE IP_CRITERIA_HIST SET AQL = 0 WHERE AQL IS NULL AND PLAN_CODE NOT IN (''%'', ''F'')';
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

Exit;