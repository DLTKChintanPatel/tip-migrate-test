/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to 
              column R_STATUS of G_CLAUSE_CODE table,
              column R_STATUS of G_COMM_CODE table,
              column R_STATUS of G_CUSTOMER table,
              column R_STATUS of G_CUSTOMER_SITE_CONTACTS table,
              column R_STATUS of G_CUSTOMER_SITES table,
              column USE_FOR_COMPLAINT_REPORT of G_CUSTOMER_SITES table,
              column POINTS_TO_PLOT of G_DASHBOARD_CONFIG_WEB table,
              column POINTS_TO_SAVE of G_DASHBOARD_CONFIG_WEB table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231010g';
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
      
        -- G_DEPARTMENTS table
        BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_DEPARTMENTS MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;


        -- G_CLAUSE_CODE table
        BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_CLAUSE_CODE MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        -- G_COMM_CODE table
        BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_COMM_CODE MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        -- G_CUSTOMER table
         BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_CUSTOMER MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        -- G_CUSTOMER_SITE_CONTACTS table
        BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_CUSTOMER_SITE_CONTACTS MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        -- G_CUSTOMER_SITES table
        BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_CUSTOMER_SITES MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_CUSTOMER_SITES MODIFY USE_FOR_COMPLAINT_REPORT DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;


	      -- G_DASHBOARD_CONFIG_WEB table
        BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_DASHBOARD_CONFIG_WEB MODIFY POINTS_TO_PLOT DEFAULT 100';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			      Execute IMMEDIATE 'ALTER TABLE G_DASHBOARD_CONFIG_WEB MODIFY POINTS_TO_SAVE DEFAULT 9999';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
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