/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Db Updater Mismatch fixes.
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
BEGIN
  filename := 'o231010d';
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
        -- G_PROJECT
        BEGIN
			    Execute IMMEDIATE 'ALTER TABLE G_PROJECT MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        -- G_REPAIR_ORDERS
        BEGIN
			    Execute IMMEDIATE 'ALTER TABLE G_REPAIR_ORDERS MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        -- G_ROUTE_CODE
        BEGIN
			    Execute IMMEDIATE 'ALTER TABLE G_ROUTE_CODE MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			    Execute IMMEDIATE 'ALTER TABLE G_ROUTE_CODE MODIFY SUPERSEDE_PREV DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			    Execute IMMEDIATE 'ALTER TABLE G_ROUTE_CODE MODIFY ROUTE_TYPE DEFAULT ''S''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			    Execute IMMEDIATE 'ALTER TABLE G_ROUTE_CODE MODIFY ROUTE_NUMBER DEFAULT 1';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
        
        BEGIN
			    Execute IMMEDIATE 'ALTER TABLE G_ROUTE_CODE MODIFY ROUTING_SEQUENCE_ID DEFAULT 0';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        -- TCM_SETUP
        BEGIN
          Execute IMMEDIATE 'ALTER TABLE TCM_SETUP MODIFY DEFAULT_TOTAL_QTY_TO_ALLOCATE NOT NULL';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
		WHEN already_not_null THEN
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