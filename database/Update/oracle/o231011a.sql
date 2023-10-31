/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/11/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column CH_TYPE_KEY of CH_TYPE table.
       		 Setting column NOTIFICATION of G_DM_CUSTOMER_REL table as NOT NULL, and then setting default value.
       		 Setting column PROMPT_USER_FOR_COM_INP_REV of RI_SETUP table as NOT NULL, and then setting default value.
       		 Setting column FORCE_REVERSAL_COMMENT of RI_SETUP table as NOT NULL, and then setting default value.
       		 Setting column PROMPT_USER_FOR_COM_INP_REV of IP_TYPE_EXT table as NOT NULL, and then setting default value.
       		 Setting column FORCE_REVERSAL_COMMENT of IP_TYPE_EXT table as NOT NULL, and then setting default value.
       		 Setting default value to column DM_VIEWER_ONLY of AC_IDS_BUM_EXT table.
       		 Updating G_VENDOR_HIST001 index of G_VENDOR_HIST table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);

BEGIN
  filename := 'o231011a';
  res := update_begin_step(filename, '10.17.1');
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
	 
	 	-- Setting default value to column CH_TYPE_KEY of CH_TYPE table
        BEGIN
			Execute IMMEDIATE 'ALTER TABLE CH_TYPE MODIFY CH_TYPE_KEY DEFAULT 0';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Setting column NOTIFICATION of G_DM_CUSTOMER_REL table as NOT NULL, and then setting default value
        BEGIN
	        BEGIN 
		        Execute IMMEDIATE 'ALTER TABLE G_DM_CUSTOMER_REL MODIFY NOTIFICATION NOT NULL';
		    EXCEPTION
	    	WHEN already_not_null THEN
		  		NULL;
		    END;
          	Execute IMMEDIATE 'ALTER TABLE G_DM_CUSTOMER_REL MODIFY NOTIFICATION DEFAULT ''T''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Setting column PROMPT_USER_FOR_COM_INP_REV of RI_SETUP table as NOT NULL, and then setting default value
        BEGIN
	        BEGIN 
		        Execute IMMEDIATE 'ALTER TABLE RI_SETUP MODIFY PROMPT_USER_FOR_COM_INP_REV NOT NULL';
		    EXCEPTION
	    	WHEN already_not_null THEN
		  		NULL;
		    END;
          	Execute IMMEDIATE 'ALTER TABLE RI_SETUP MODIFY PROMPT_USER_FOR_COM_INP_REV DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Setting column FORCE_REVERSAL_COMMENT of RI_SETUP table as NOT NULL, and then setting default value
        BEGIN
	        BEGIN 
		        Execute IMMEDIATE 'ALTER TABLE RI_SETUP MODIFY FORCE_REVERSAL_COMMENT NOT NULL';
		    EXCEPTION
	    	WHEN already_not_null THEN
		  		NULL;
		    END;
          	Execute IMMEDIATE 'ALTER TABLE RI_SETUP MODIFY FORCE_REVERSAL_COMMENT DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Setting column PROMPT_USER_FOR_COM_INP_REV of IP_TYPE_EXT table as NOT NULL, and then setting default value
        BEGIN
	        BEGIN 
		        Execute IMMEDIATE 'ALTER TABLE IP_TYPE_EXT MODIFY PROMPT_USER_FOR_COM_INP_REV NOT NULL';
		    EXCEPTION
	    	WHEN already_not_null THEN
		  		NULL;
		    END;
          	Execute IMMEDIATE 'ALTER TABLE IP_TYPE_EXT MODIFY PROMPT_USER_FOR_COM_INP_REV DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Setting column FORCE_REVERSAL_COMMENT of IP_TYPE_EXT table as NOT NULL, and then setting default value
        BEGIN
	        BEGIN 
		        Execute IMMEDIATE 'ALTER TABLE IP_TYPE_EXT MODIFY FORCE_REVERSAL_COMMENT NOT NULL';
		    EXCEPTION
	    	WHEN already_not_null THEN
		  		NULL;
		    END;
          	Execute IMMEDIATE 'ALTER TABLE IP_TYPE_EXT MODIFY FORCE_REVERSAL_COMMENT DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Setting default value to column DM_VIEWER_ONLY of AC_IDS_BUM_EXT table
        BEGIN
			Execute IMMEDIATE 'ALTER TABLE AC_IDS_BUM_EXT MODIFY DM_VIEWER_ONLY DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Updating G_VENDOR_HIST001 index of G_VENDOR_HIST table
        BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_VENDOR_HIST001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_VENDOR_HIST001 ON G_VENDOR_HIST (V_NUMBER , BUSINESS_UNIT , SUPPLIER_REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;


        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
    end;
  End If;
END;
/

Exit;