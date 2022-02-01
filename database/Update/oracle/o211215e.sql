/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: 10.0.0.16
      issue: TWJ-2109
       desc: set Not Null and default value for CONTRACT_VALIDATE, CUSTOMER_NUMBER_VALIDATE, PN_VALIDATE, PROGRAM_VALIDATE, PROJECT_VALIDATE, 
             SN_VALIDATE, USE_EMAIL_FOR_RSK, USE_RSK_TO_STD_TEXT columns in RSK_TYPE, RSK_TYPE_HIST table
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
  filename := 'o211215e';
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
        
        --CONTRACT_VALIDATE
		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY CONTRACT_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY CONTRACT_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY CONTRACT_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY CONTRACT_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;

        
        --CUSTOMER_NUMBER_VALIDATE
		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY CUSTOMER_NUMBER_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY CUSTOMER_NUMBER_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY CUSTOMER_NUMBER_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY CUSTOMER_NUMBER_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        

        --PN_VALIDATE
		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY PN_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY PN_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY PN_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY PN_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        
        --PROGRAM_VALIDATE
		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY PROGRAM_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY PROGRAM_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY PROGRAM_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY PROGRAM_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        
        --PROJECT_VALIDATE
		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY PROJECT_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY PROJECT_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY PROJECT_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY PROJECT_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        
        
        --SN_VALIDATE
		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY SN_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY SN_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY SN_VALIDATE NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY SN_VALIDATE DEFAULT ''O''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        

        --USE_EMAIL_FOR_RSK
		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY USE_EMAIL_FOR_RSK NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY USE_EMAIL_FOR_RSK DEFAULT ''F''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY USE_EMAIL_FOR_RSK NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY USE_EMAIL_FOR_RSK DEFAULT ''F''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
        

        --USE_RSK_TO_STD_TEXT
		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY USE_RSK_TO_STD_TEXT NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE MODIFY USE_RSK_TO_STD_TEXT DEFAULT ''M''';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;


		
		BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY USE_RSK_TO_STD_TEXT NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY USE_RSK_TO_STD_TEXT DEFAULT ''M''';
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