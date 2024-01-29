/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: 10.0.0.16
      issue: TWJ-2109
       desc: Update RSK_TYPE and RSK_TYPE_HIST with default values for NULL data in columns CONTRACT_VALIDATE, CUSTOMER_NUMBER_VALIDATE, 
                PN_VALIDATE, PROGRAM_VALIDATE, PROJECT_VALIDATE,  SN_VALIDATE, USE_EMAIL_FOR_RSK, USE_RSK_TO_STD_TEXT columns
             Update RSK_TASK_PLAN_HIST set RSK_TASK_PLAN_PK for NULL data
			 Update SR_QIC_RANKS set REVISION for NULL data
             Spilting the script as Oracle doesn't allow running update and modification with the same script.
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	record_exists number := 0;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	already_not_null EXCEPTION;
	PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o211215c';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------


        BEGIN
			execute immediate 'UPDATE RSK_TYPE SET CONTRACT_VALIDATE = ''O'' WHERE CONTRACT_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE_HIST SET CONTRACT_VALIDATE = ''O'' WHERE CONTRACT_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE SET CUSTOMER_NUMBER_VALIDATE = ''O'' WHERE CUSTOMER_NUMBER_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE_HIST SET CUSTOMER_NUMBER_VALIDATE = ''O'' WHERE CUSTOMER_NUMBER_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE SET PN_VALIDATE = ''O'' WHERE PN_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE_HIST SET PN_VALIDATE = ''O'' WHERE PN_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE SET PROGRAM_VALIDATE = ''O'' WHERE PROGRAM_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE_HIST SET PROGRAM_VALIDATE = ''O'' WHERE PROGRAM_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE SET PROJECT_VALIDATE = ''O'' WHERE PROJECT_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE_HIST SET PROJECT_VALIDATE = ''O'' WHERE PROJECT_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE SET SN_VALIDATE = ''O'' WHERE SN_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE_HIST SET SN_VALIDATE = ''O'' WHERE SN_VALIDATE IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE SET USE_EMAIL_FOR_RSK = ''F'' WHERE USE_EMAIL_FOR_RSK IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE_HIST SET USE_EMAIL_FOR_RSK = ''F'' WHERE USE_EMAIL_FOR_RSK IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE SET USE_RSK_TO_STD_TEXT = ''M'' WHERE USE_RSK_TO_STD_TEXT IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        BEGIN
			execute immediate 'UPDATE RSK_TYPE_HIST SET USE_RSK_TO_STD_TEXT = ''M'' WHERE USE_RSK_TO_STD_TEXT IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;

        
        -- RSK_TASK_PLAN_HIST
        BEGIN
			MERGE into RSK_TASK_PLAN_HIST 
			USING RSK_TASK_PLAN
			ON (RSK_TASK_PLAN.TPSN = RSK_TASK_PLAN_HIST.TPSN AND RSK_TASK_PLAN.BUSINESS_UNIT = RSK_TASK_PLAN_HIST.BUSINESS_UNIT)
			WHEN MATCHED THEN UPDATE SET RSK_TASK_PLAN_HIST.RSK_TASK_PLAN_PK = RSK_TASK_PLAN.RSK_TASK_PLAN_PK 
			WHERE RSK_TASK_PLAN_HIST.RSK_TASK_PLAN_PK IS NULL;

			execute immediate 'UPDATE RSK_TASK_PLAN_HIST SET RSK_TASK_PLAN_PK = 0 WHERE RSK_TASK_PLAN_PK IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


        -- SR_QIC_RANKS
        BEGIN
			execute immediate 'UPDATE SR_QIC_RANKS SET REVISION = 1 WHERE REVISION IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;