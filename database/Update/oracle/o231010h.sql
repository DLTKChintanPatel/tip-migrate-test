/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column INCLUDE_DPMO_CALC of SR_SETUP_HIST table.
             Setting default value to column POINTS_TO_PLOT of G_DASHBOARD_CONFIG table.
             Setting default value to column POINTS_TO_SAVE of G_DASHBOARD_CONFIG table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231010h';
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
	 	
	 	-- Setting default value to column INCLUDE_DPMO_CALC of SR_SETUP_HIST table
        BEGIN
			Execute IMMEDIATE 'ALTER TABLE SR_SETUP_HIST MODIFY INCLUDE_DPMO_CALC DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Setting default value to column POINTS_TO_PLOT of G_DASHBOARD_CONFIG table
        BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_DASHBOARD_CONFIG MODIFY POINTS_TO_PLOT DEFAULT 100';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- Setting default value to column POINTS_TO_SAVE of G_DASHBOARD_CONFIG table
        BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_DASHBOARD_CONFIG MODIFY POINTS_TO_SAVE DEFAULT 9999';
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