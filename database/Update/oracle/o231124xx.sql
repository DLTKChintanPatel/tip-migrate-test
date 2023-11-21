/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
    date: 11/04/2023
    versions: 10.18
    issue: TFS-1980117
    desc: Add new columns FLOW_OVER_SUPPLIER, FLOW_OVER_PART_NUMBER, FLOW_OVER_CONTRACT, FLOW_OVER_PROJECT, FLOW_OVER_PO_NUMBER, 
        FLOW_OVER_PRODUCT_GROUP, FLOW_OVER_PROGRAM_CODE, FLOW_OVER_PLANNER, FLOW_OVER_CUSTOMER, FLOW_OVER_PRODUCT_SUB_GROUP, 
        FLOW_OVER_MANUFACTURER_PART_NUMBER, FLOW_OVER_PART_CRITICALITY, FLOW_OVER_SALES_ORDER_NUMBER, FLOW_OVER_SALES_ORDER_LINE_NUMBER, 
        FLOW_OVER_SITE_CODE, FLOW_OVER_BUYER, FLOW_OVER_PRIORITY, FLOW_OVER_RELEASE_NUMBER, FLOW_OVER_PART_REVISION, FLOW_OVER_COMMODITY_CODE, 
        FLOW_OVER_RELEASE, FLOW_OVER_SUMMARY, FLOW_OVER_END_USE_PART_MODEL_NUMBER, FLOW_OVER_PART_DESCRIPTION, FLOW_OVER_PO_LINE_NUMBER, 
        FLOW_OVER_CHANGE_DESCRIPTION to CM_TYPE and CM_TYPE_HIST tables.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'm231124xx';
  res := update_begin_step(filename, '10.18');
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
        Execute Immediate
            'ALTER TABLE CM_TYPE ADD FLOW_OVER_SUPPLIER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
            EXCEPTION
                WHEN column_exists THEN
                    NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SUPPLIER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PART_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PART_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_CONTRACT VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_CONTRACT VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PROJECT VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PROJECT VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PO_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PO_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PRODUCT_GROUP VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PRODUCT_GROUP VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PROGRAM_CODE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PROGRAM_CODE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PLANNER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PLANNER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_CUSTOMER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_CUSTOMER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
    Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PRODUCT_SUB_GROUP VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PRODUCT_SUB_GROUP VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
    'ALTER TABLE CM_TYPE ADD FLOW_OVER_MANUFACTURER_PART_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_MANUFACTURER_PART_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PART_CRITICALITY VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PART_CRITICALITY VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_SALES_ORDER_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SALES_ORDER_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_SALES_ORDER_LINE_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SALES_ORDER_LINE_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_SITE_CODE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SITE_CODE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_BUYER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_BUYER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
    NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PRIORITY VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PRIORITY VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_RELEASE_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_RELEASE_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PART_REVISION VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PART_REVISION VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_COMMODITY_CODE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_COMMODITY_CODE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_RELEASE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_RELEASE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_SUMMARY VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SUMMARY VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_END_USE_PART_MODEL_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_END_USE_PART_MODEL_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PART_DESCRIPTION VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PART_DESCRIPTION VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_PO_LINE_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PO_LINE_NUMBER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;

    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE ADD FLOW_OVER_CHANGE_DESCRIPTION VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
    END;
    BEGIN
        Execute Immediate
        'ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_CHANGE_DESCRIPTION VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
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