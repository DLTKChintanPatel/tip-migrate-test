/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: TIP Engg.
   date: 06/17/2021
   versions: 10.0.0.16
   issue: TWJ-5428
   desc: Increase ALTERNATE to 60 characters
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
  filename := 'o210617b';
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
		Execute Immediate 'ALTER TABLE APQ_RECORD MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	 
    BEGIN
		Execute Immediate 'ALTER TABLE APQ_RECORD_HIST MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE FME_RECORD MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE FME_RECORD_HIST MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE G_ROUTE_CODE MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE G_ROUTE_OPERATION_STEPS MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE G_WORK_ORDERS MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE RSK_RECORD MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

BEGIN
		Execute Immediate 'ALTER TABLE SN_BOM_UPPER MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

	BEGIN
		Execute Immediate 'ALTER TABLE SN_SPEC_INSTRUCTIONS MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

	BEGIN
		Execute Immediate 'ALTER TABLE STG_BOM_UPPER MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

	BEGIN
		Execute Immediate 'ALTER TABLE STG_ROUTE_CODE MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

	BEGIN
		Execute Immediate 'ALTER TABLE STG_WORK_ORDER MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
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