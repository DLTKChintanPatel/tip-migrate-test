/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Selva
   date: 04/07/2021
   versions: 10.0.0.16
   issue: TWJ-3783
   desc: Add Default Values for TIPQA Target Tables like staging table and sync required fields between staging and target tables.
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm210407c'

        execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
    if @res = 1
Begin
    PRINT 'skipped ' + @filename
    RETURN
End
Else
Begin
    PRINT 'execute ' + @filename
    -- ----------------------------------------------------------------------
    --			Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Table Name : G_ALT_ITEM changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ALT_ITEM'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	 ALTER TABLE G_ALT_ITEM ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ALT_ITEM'
    AND column_name = 'PREFERRED_PART' AND column_default is NULL)

	 ALTER TABLE G_ALT_ITEM ADD DEFAULT 'T' FOR PREFERRED_PART;


    -- Table Name : SN_BOM_LOWER changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TRACE_BY_SERIAL_NUMBER' AND column_default is NULL)

	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TRACE_BY_SERIAL_NUMBER;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TRACE_BY_LOT_CODE' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TRACE_BY_LOT_CODE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TRACE_BY_DATE_CODE' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TRACE_BY_DATE_CODE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TRACE_BY_RECEIVER_NUMBER' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TRACE_BY_RECEIVER_NUMBER;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TRACE_BY_HEAT_CODE' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TRACE_BY_HEAT_CODE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'LL_COMPONENT_RELEASE' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'T' FOR LL_COMPONENT_RELEASE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TRACE_BY_UID' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TRACE_BY_UID;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TRACE_BY_WORK_ORDER' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TRACE_BY_WORK_ORDER;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TRACE_BY_SHELF_LIFE' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TRACE_BY_SHELF_LIFE;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'TIME_CONTROLLED_ITEM' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR TIME_CONTROLLED_ITEM;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'SOFTWARE_REQUIRED' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR SOFTWARE_REQUIRED;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'ITEM_TYPE' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR ITEM_TYPE;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_LOWER'
    AND column_name = 'SOFTWARE_TYPE' AND column_default is NULL)

    	 ALTER TABLE SN_BOM_LOWER ADD DEFAULT 'F' FOR SOFTWARE_TYPE;

    -- Table Name : SN_BOM_UPPER changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_BOM_UPPER'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	 ALTER TABLE SN_BOM_UPPER ADD DEFAULT 'A' FOR R_STATUS;

     -- Table Name : STG_BOM_UPPER changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_BOM_UPPER'
    AND column_name = 'UL_PART_REV')

    ALTER TABLE STG_BOM_UPPER ALTER COLUMN UL_PART_REV nvarchar(20) NOT NULL

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_BOM_UPPER'
    AND column_name = 'WORK_ORDER')

    ALTER TABLE STG_BOM_UPPER ALTER COLUMN WORK_ORDER nvarchar(50) NOT NULL

    -- Table Name : G_CLAUSE_CODE changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_CLAUSE_CODE'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	ALTER TABLE G_CLAUSE_CODE ADD DEFAULT 'A' FOR R_STATUS;


    -- Table Name : G_COMM_CODE changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_COMM_CODE'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	ALTER TABLE G_COMM_CODE ADD DEFAULT 'A' FOR R_STATUS;

    -- Table Name : G_CUSTOMER changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_CUSTOMER'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	ALTER TABLE G_CUSTOMER ADD DEFAULT 'A' FOR R_STATUS;


    -- Table Name : G_CUSTOMER_SITES changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_CUSTOMER_SITES'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	ALTER TABLE G_CUSTOMER_SITES ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_CUSTOMER_SITES'
    AND column_name = 'USE_FOR_COMPLAINT_REPORT' AND column_default is NULL)

	ALTER TABLE G_CUSTOMER_SITES ADD DEFAULT 'F' FOR USE_FOR_COMPLAINT_REPORT;


    -- Table Name : G_CUSTOMER_SITE_CONTACTS changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_CUSTOMER_SITE_CONTACTS'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	ALTER TABLE G_CUSTOMER_SITE_CONTACTS ADD DEFAULT 'A' FOR R_STATUS;

    -- Table Name : G_DEPARTMENTS changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_DEPARTMENTS'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	ALTER TABLE G_DEPARTMENTS ADD DEFAULT 'A' FOR R_STATUS;

    -- Table Name : GT_CAL_RECORD changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_CAL_RECORD'
    AND column_name = 'CAL_COMPLETE' AND column_default is NULL)

	ALTER TABLE GT_CAL_RECORD ADD DEFAULT 'F' FOR CAL_COMPLETE;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_CAL_RECORD'
    AND column_name = 'CAL_TYPE' AND column_default is NULL)

	ALTER TABLE GT_CAL_RECORD ADD DEFAULT 'C' FOR CAL_TYPE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_CAL_RECORD'
    AND column_name = 'PM_COMPLETE' AND column_default is NULL)

	ALTER TABLE GT_CAL_RECORD ADD DEFAULT 'F' FOR PM_COMPLETE;

    -- Table Name : GT_MASTER changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_MASTER'
    AND column_name = 'CAL_INT_OR_EXT' AND column_default is NULL)

	ALTER TABLE GT_MASTER ADD DEFAULT 'I' FOR CAL_INT_OR_EXT;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_MASTER'
    AND column_name = 'CAL_STANDARD' AND column_default is NULL)

	ALTER TABLE GT_MASTER ADD DEFAULT 'F' FOR CAL_STANDARD;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_MASTER'
    AND column_name = 'GT_STATUS_CODE' AND column_default is NULL)

	ALTER TABLE GT_MASTER ADD DEFAULT 'NEW' FOR GT_STATUS_CODE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_MASTER'
    AND column_name = 'USE_AS_TST_STATION' AND column_default is NULL)

	ALTER TABLE GT_MASTER ADD DEFAULT 'F' FOR USE_AS_TST_STATION;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_MASTER'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	ALTER TABLE GT_MASTER ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_MASTER'
    AND column_name = 'INV_LAST_ACCOUNTED' AND column_default is NULL)

	ALTER TABLE GT_MASTER ADD DEFAULT 'F' FOR INV_LAST_ACCOUNTED;

    -- Table Name : GT_CAL_RESULT changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_CAL_RESULT'
    AND column_name = 'IS_TEXT_REVISED' AND column_default is NULL)

	ALTER TABLE GT_CAL_RESULT ADD DEFAULT 'F' FOR IS_TEXT_REVISED;

    -- Table Name : RI_PO_LINE_ITEM changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_PO_LINE_ITEM'
    AND column_name = 'R_STATUS' AND column_default is NULL)

	ALTER TABLE RI_PO_LINE_ITEM ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_PO_LINE_ITEM'
    AND column_name = 'RELEASE_NUM' AND column_default is NULL)
	    ALTER TABLE RI_PO_LINE_ITEM ADD DEFAULT '0' FOR RELEASE_NUM;

     if exists (select * from sysindexes where name = 'RI_PO_LINE_ITEM002')
        DROP INDEX RI_PO_LINE_ITEM.RI_PO_LINE_ITEM002;

    if exists (select * from sysindexes where name = 'RI_PO_LINE_ITEM004')
        DROP INDEX RI_PO_LINE_ITEM.RI_PO_LINE_ITEM004;

    IF COL_LENGTH('RI_PO_LINE_ITEM','PO_LINE_STATUS') IS NOT NULL
        ALTER TABLE RI_PO_LINE_ITEM ALTER COLUMN PO_LINE_STATUS nvarchar(1) NOT NULL;

     if Not exists (select * from sysindexes where name = 'RI_PO_LINE_ITEM002')
    CREATE NONCLUSTERED INDEX RI_PO_LINE_ITEM002 ON RI_PO_LINE_ITEM (PO_LINE_STATUS,INSP_REQUIRED,BUSINESS_UNIT);

    if Not exists (select * from sysindexes where name = 'RI_PO_LINE_ITEM004')
    CREATE NONCLUSTERED INDEX RI_PO_LINE_ITEM004 ON RI_PO_LINE_ITEM (PART_NUMBER,PO_LINE_STATUS,BUSINESS_UNIT);


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_PO_LINE_ITEM'
    AND column_name = 'PO_LINE_STATUS' AND column_default is NULL)
	    ALTER TABLE RI_PO_LINE_ITEM ADD DEFAULT 'O'  FOR PO_LINE_STATUS;

    -- Table Name : SR_RECEIVER changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SR_RECEIVER'
    AND column_name = 'R_STATUS' AND column_default is NULL)
        ALTER TABLE SR_RECEIVER ADD DEFAULT 'A' FOR R_STATUS;

     if exists (select * from sysindexes where name = 'SR_RECEIVER002')
        DROP INDEX SR_RECEIVER.SR_RECEIVER002;

    IF COL_LENGTH('SR_RECEIVER','RECEIVER_NUM') IS NOT NULL
        ALTER TABLE SR_RECEIVER ALTER COLUMN RECEIVER_NUM nvarchar(50) NOT NULL;

    if Not exists (select * from sysindexes where name = 'SR_RECEIVER002')
        CREATE NONCLUSTERED INDEX SR_RECEIVER002 ON SR_RECEIVER (RECEIVER_NUM);

    IF COL_LENGTH('SR_RECEIVER','SHIPMENT_NUM') IS NOT NULL
        UPDATE SR_RECEIVER SET SHIPMENT_NUM = 1 WHERE SHIPMENT_NUM IS NULL;

    IF COL_LENGTH('SR_RECEIVER','SHIPMENT_NUM') IS NOT NULL
       ALTER TABLE SR_RECEIVER ALTER COLUMN SHIPMENT_NUM numeric(10,0) NOT NULL;
       
    -- Table Name : G_PROJECT changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_PROJECT'
    AND column_name = 'R_STATUS' AND column_default is NULL)

    ALTER TABLE G_PROJECT ADD DEFAULT 'A' FOR R_STATUS;

    -- Table Name : G_REPAIR_ORDERS changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_REPAIR_ORDERS'
    AND column_name = 'R_STATUS' AND column_default is NULL)
        ALTER TABLE G_REPAIR_ORDERS ADD DEFAULT 'A' FOR R_STATUS;

    -- Table Name : G_ROUTE_CODE changes ---
    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_CODE'
    AND column_name = 'R_STATUS' AND column_default is NULL)

        ALTER TABLE G_ROUTE_CODE ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_CODE'
    AND column_name = 'SUPERSEDE_PREV' AND column_default is NULL)

    ALTER TABLE G_ROUTE_CODE ADD DEFAULT 'F' FOR SUPERSEDE_PREV;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_CODE'
    AND column_name = 'ROUTE_TYPE' AND column_default is NULL)

    ALTER TABLE G_ROUTE_CODE ADD DEFAULT 'S' FOR ROUTE_TYPE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_CODE'
    AND column_name = 'ROUTE_NUMBER' AND column_default is NULL)

    ALTER TABLE G_ROUTE_CODE ADD DEFAULT '1' FOR ROUTE_NUMBER;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_CODE'
    AND column_name = 'ROUTING_SEQUENCE_ID' AND column_default is NULL)

    ALTER TABLE G_ROUTE_CODE ADD DEFAULT '-1' FOR ROUTING_SEQUENCE_ID;

    -- Table Name : STG_SN_TRANSACTIONS changes ---

    IF COL_LENGTH('STG_SN_TRANSACTIONS','SUBINVENTORY') IS NOT NULL
        ALTER TABLE STG_SN_TRANSACTIONS ALTER COLUMN SUBINVENTORY nvarchar(20) NOT NULL;

    -- Table Name : G_VENDOR changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_VENDOR'
    AND column_name = 'R_STATUS' AND column_default is NULL)

    ALTER TABLE G_VENDOR ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_VENDOR'
    AND column_name = 'SUBTIER_TYPE' AND column_default is NULL)

    ALTER TABLE G_VENDOR ADD DEFAULT 'P' FOR SUBTIER_TYPE;

    -- Table Name : G_VENDOR_SITES changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_VENDOR_SITES'
    AND column_name = 'R_STATUS' AND column_default is NULL)

    ALTER TABLE G_VENDOR_SITES ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_VENDOR_SITES'
    AND column_name = 'USE_FOR_REPORTS' AND column_default is NULL)

    ALTER TABLE G_VENDOR_SITES ADD DEFAULT 'F' FOR USE_FOR_REPORTS;

    -- Table Name : G_WORK_ORDERS changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDERS'
    AND column_name = 'R_STATUS' AND column_default is NULL)

    ALTER TABLE G_WORK_ORDERS ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDERS'
    AND column_name = 'WORK_ORDER_STATUS' AND column_default is NULL)

       ALTER TABLE G_WORK_ORDERS ADD DEFAULT 'REL' FOR WORK_ORDER_STATUS;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDERS'
    AND column_name = 'WORK_ORDER_NOTE_MTSN' AND column_default is NULL)

        ALTER TABLE G_WORK_ORDERS ADD DEFAULT '0' FOR WORK_ORDER_NOTE_MTSN


    -- Table Name : STG_WORK_ORDER_CUSTOMER changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_WORK_ORDER_CUSTOMER'
    AND column_name = 'WORK_ORDER')

    ALTER TABLE STG_WORK_ORDER_CUSTOMER ALTER COLUMN WORK_ORDER nvarchar(240) NOT NULL

    -- Table Name : STG_WORK_ORDER_OPERATION_STEPS changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'STEP_ORDER')

    ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN STEP_ORDER numeric(10) NOT NULL

     IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'OPERATION_CODE')

    ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN OPERATION_CODE nvarchar(15) NOT NULL

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'OPERATION_STATUS')
    	ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN OPERATION_STATUS nvarchar(10) NOT NULL;

     
    IF COL_LENGTH('STG_WORK_ORDER_OPERATION_STEPS','STEP_ORDER_SUB') IS NOT NULL
    	UPDATE STG_WORK_ORDER_OPERATION_STEPS SET STEP_ORDER_SUB = 0 WHERE STEP_ORDER_SUB IS NULL;
   
    IF COL_LENGTH('STG_WORK_ORDER_OPERATION_STEPS','STEP_ORDER_SUB') IS NOT NULL
    	ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN STEP_ORDER_SUB numeric(10) NOT NULL;

    -- Table Name : G_WORK_ORDER_OPERATION_STEPS changes ----

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'R_STATUS' AND column_default is NULL)

    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'ALT_OPERATION' AND column_default is NULL)

    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT 'N' FOR ALT_OPERATION;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'LAUNCH_EXTERNAL_TYPE' AND column_default is NULL)

    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT 'N' FOR LAUNCH_EXTERNAL_TYPE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'OP_CONTROL_INSPECTION' AND column_default is NULL)

    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT 'F' FOR OP_CONTROL_INSPECTION;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'OP_CONTROL_MANUFACTURING' AND column_default is NULL)

    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT 'F' FOR OP_CONTROL_MANUFACTURING;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS'
    AND column_name = 'OP_CONTROL_OSP' AND column_default is NULL)

    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT 'F' FOR OP_CONTROL_OSP;

    -- Table Name : G_WORK_ORDERS_PICK_LIST changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDERS_PICK_LIST'
    AND column_name = 'R_STATUS' AND column_default is NULL)

   ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD DEFAULT 'A' FOR R_STATUS;

    -- Table Name : STG_SPECIFIC_CRITERIA changes ---

   -- IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_SPECIFIC_CRITERIA'
   -- AND column_name = 'OPERATION_CODE')

   -- ALTER TABLE STG_SPECIFIC_CRITERIA ALTER COLUMN OPERATION_CODE nvarchar(15) NOT NULL;

    --IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_SPECIFIC_CRITERIA'
    --AND column_name = 'PRELOAD_QTY_TYPE')

   -- ALTER TABLE STG_SPECIFIC_CRITERIA ALTER COLUMN PRELOAD_QTY_TYPE nvarchar(1) NOT NULL

    --IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_SPECIFIC_CRITERIA'
    --AND column_name = 'PROCESS_CODE')

    --ALTER TABLE STG_SPECIFIC_CRITERIA ALTER COLUMN PROCESS_CODE nvarchar(20) NOT NULL

    -- Table Name : IP_CRITERIA changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'MEASUREMENT_REQ' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'F' FOR MEASUREMENT_REQ;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'PLAN_CODE' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT '%' FOR PLAN_CODE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'FIRSTARTICLE' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'F' FOR FIRSTARTICLE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'LOT_BY_LOT' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'T' FOR LOT_BY_LOT;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'REWORK' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'F' FOR REWORK;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'PERCENT_QTY' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT '100' FOR PERCENT_QTY;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'ENGINEERING' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'F' FOR ENGINEERING;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'PERIOD_TYPE' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'N' FOR PERIOD_TYPE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'ACCOUNTABILITY' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'C' FOR ACCOUNTABILITY;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'MEASUREMENT_TYPE' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'A' FOR MEASUREMENT_TYPE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'TOLERANCE_TYPE' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'D' FOR TOLERANCE_TYPE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'TOOL_NUMBERS_REQUIRED' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'F' FOR TOOL_NUMBERS_REQUIRED;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'ALLOW_ATTRIBUTE_SPECS' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'F' FOR ALLOW_ATTRIBUTE_SPECS;


    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'REQUIRE_REVISION' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'F' FOR REQUIRE_REVISION;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'PRVNT_IF_PRIOR_CRIT_INCMP' AND column_default is NULL)

    ALTER TABLE IP_CRITERIA ADD DEFAULT 'F' FOR PRVNT_IF_PRIOR_CRIT_INCMP;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRITERIA'
    AND column_name = 'CRIT_CODE')

    ALTER TABLE IP_CRITERIA ALTER COLUMN CRIT_CODE nvarchar(20) NOT NULL

    -- Table Name : RI_CRITERIA changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'MEASUREMENT_REQ' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR MEASUREMENT_REQ;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'FIRSTARTICLE' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR FIRSTARTICLE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'ENGINEERING' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR ENGINEERING;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'LOT_BY_LOT' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR LOT_BY_LOT;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'PERIODIC_INSP' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR PERIODIC_INSP;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'PERCENT_QTY' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT '100' FOR PERCENT_QTY;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'APPLIES_TO_CERTIFY' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR APPLIES_TO_CERTIFY;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'SOURCE_INSP' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR SOURCE_INSP;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'R_STATUS' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'A' FOR R_STATUS;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'ACCOUNTABILITY' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'C' FOR ACCOUNTABILITY;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'MEASUREMENT_TYPE' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'A' FOR MEASUREMENT_TYPE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'TOLERANCE_TYPE' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'D' FOR TOLERANCE_TYPE;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'TOOL_NUMBERS_REQUIRED' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR TOOL_NUMBERS_REQUIRED;

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRITERIA'
    AND column_name = 'ALLOW_ATTRIBUTE_SPECS' AND column_default is NULL)

    ALTER TABLE RI_CRITERIA ADD DEFAULT 'F' FOR ALLOW_ATTRIBUTE_SPECS;

    -- Table Name : G_WORK_ORDERS_PICK_LIST changes ---

    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_RECORD' AND column_name = 'R_STATUS' AND column_default is NULL)

   ALTER TABLE RI_RECORD ADD DEFAULT 'A' FOR R_STATUS;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go