/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 09/20/2024
   versions: 10.19
   issue: 2238959
   desc: Update the value of PERCENT_QTY column of RI_CRITERIA, RI_COMM_CRIT, RI_COMM_CRIT_HIST, IP_CRITERIA, IP_CRITERIA_HIST
    IP_COMM_CRIT and IP_COMM_CRIT_HIST tables
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o240920a';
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
			--RI_CRITERIA
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE RI_CRITERIA SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 

            --RI_COMM_CRIT
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE RI_COMM_CRIT SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 

            --RI_COMM_CRIT_HIST
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE RI_COMM_CRIT_HIST SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 

            --IP_CRITERIA
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE IP_CRITERIA SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 

			--IP_CRITERIA_HIST
			BEGIN
                EXECUTE IMMEDIATE 'UPDATE IP_CRITERIA_HIST SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 

            --IP_COMM_CRIT
            BEGIN
                EXECUTE IMMEDIATE 'UPDATE IP_COMM_CRIT SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN (''%'', ''F'')';
			EXCEPTION
			WHEN column_not_exists THEN
				NULL;
            END; 
			
			--IP_COMM_CRIT_HIST
            BEGIN
                EXECUTE IMMEDIATE 'UPDATE IP_COMM_CRIT_HIST SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN (''%'', ''F'')';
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