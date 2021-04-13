/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Selva
   date: 04/07/2021
   versions: 10.0.0.16
   issue: TWJ-3903
   desc: Add Default Values for TIPQA Target Tables like staging table and sync required fields between staging and target tables
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    already_not_null EXCEPTION;
    PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
    filename := 'o210407c';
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

            -- Table Name : G_ALT_ITEM changes ---

            execute immediate
            'ALTER TABLE G_ALT_ITEM MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE G_ALT_ITEM MODIFY PREFERRED_PART VARCHAR2(1 CHAR) DEFAULT ''T''';

            -- Table Name : SN_BOM_LOWER changes ---

            execute immediate
            'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_SERIAL_NUMBER VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
           'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_LOT_CODE VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
             'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_DATE_CODE VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_RECEIVER_NUMBER VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_HEAT_CODE VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE SN_BOM_LOWER MODIFY LL_COMPONENT_RELEASE VARCHAR2(1 CHAR) DEFAULT ''T''';

            execute immediate
            'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_UID VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_WORK_ORDER VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
           'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_SHELF_LIFE VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
           'ALTER TABLE SN_BOM_LOWER MODIFY TIME_CONTROLLED_ITEM VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
           'ALTER TABLE SN_BOM_LOWER MODIFY SOFTWARE_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE SN_BOM_LOWER MODIFY ITEM_TYPE VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE SN_BOM_LOWER MODIFY SOFTWARE_TYPE VARCHAR2(1 CHAR) DEFAULT ''F''';

            -- Table Name : SN_BOM_UPPER changes ---

            execute immediate
           'ALTER TABLE SN_BOM_UPPER MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''F''';

            -- Table Name : STG_BOM_UPPER changes ---

            begin
                execute immediate 'ALTER TABLE STG_BOM_UPPER MODIFY UL_PART_REV VARCHAR2(20 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            begin
            execute immediate 'ALTER TABLE STG_BOM_UPPER MODIFY WORK_ORDER VARCHAR2(50 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            -- Table Name : G_CLAUSE_CODE changes ---

            execute immediate
            'ALTER TABLE G_CLAUSE_CODE MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

           -- Table Name : G_COMM_CODE changes ---

            execute immediate
           'ALTER TABLE G_COMM_CODE MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            -- Table Name : G_CUSTOMER changes ---

            execute immediate
            'ALTER TABLE G_CUSTOMER MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

           -- Table Name : G_CUSTOMER_SITES changes ---
            execute immediate
            'ALTER TABLE G_CUSTOMER_SITES MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
           'ALTER TABLE G_CUSTOMER_SITES MODIFY USE_FOR_COMPLAINT_REPORT VARCHAR2(1 CHAR) DEFAULT ''F''';

            -- Table Name : G_CUSTOMER_SITE_CONTACTS changes ---

            execute immediate
            'ALTER TABLE G_CUSTOMER_SITE_CONTACTS MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            -- Table Name : G_DEPARTMENTS changes ---

            execute immediate
            'ALTER TABLE G_DEPARTMENTS MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';


            -- Table Name : GT_CAL_RECORD changes ---
            execute immediate
            'ALTER TABLE GT_CAL_RECORD MODIFY CAL_COMPLETE VARCHAR2(1 CHAR) DEFAULT ''F''';

           execute immediate
           'ALTER TABLE GT_CAL_RECORD MODIFY CAL_TYPE VARCHAR2(1 CHAR) DEFAULT ''C''';

           execute immediate
           'ALTER TABLE GT_CAL_RECORD MODIFY PM_COMPLETE VARCHAR2(1 CHAR) DEFAULT ''F''';

            -- Table Name : GT_MASTER changes ---

            execute immediate
            'ALTER TABLE GT_MASTER MODIFY CAL_INT_OR_EXT VARCHAR2(1 CHAR) DEFAULT ''I''';

            execute immediate
            'ALTER TABLE GT_MASTER MODIFY CAL_STANDARD VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE GT_MASTER MODIFY GT_STATUS_CODE VARCHAR2(4 CHAR) DEFAULT ''NEW''';

            execute immediate
            'ALTER TABLE GT_MASTER MODIFY USE_AS_TST_STATION VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE GT_MASTER MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE GT_MASTER MODIFY INV_LAST_ACCOUNTED VARCHAR2(1 CHAR) DEFAULT ''F''';

            -- Table Name : GT_CAL_RESULT changes ---

             execute immediate
            'ALTER TABLE GT_CAL_RESULT MODIFY IS_TEXT_REVISED VARCHAR2(1 CHAR) DEFAULT ''F''';

            -- Table Name : RI_PO_LINE_ITEM changes ---
             execute immediate
            'ALTER TABLE RI_PO_LINE_ITEM MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

             execute immediate
            'ALTER TABLE RI_PO_LINE_ITEM MODIFY RELEASE_NUM NUMBER(10,0) DEFAULT ''0''';

             execute immediate
            'DROP INDEX RI_PO_LINE_ITEM002';

             execute immediate
            'DROP INDEX RI_PO_LINE_ITEM004';

             begin
             execute immediate 'ALTER TABLE RI_PO_LINE_ITEM MODIFY PO_LINE_STATUS VARCHAR2(1 CHAR) NOT NULL';
             exception
               when already_not_null then
                NULL;
	         end;

             execute immediate
             'CREATE INDEX RI_PO_LINE_ITEM002 ON RI_PO_LINE_ITEM (PO_LINE_STATUS,INSP_REQUIRED,BUSINESS_UNIT)';

             execute immediate
             'CREATE INDEX RI_PO_LINE_ITEM004 ON RI_PO_LINE_ITEM (PART_NUMBER,PO_LINE_STATUS,BUSINESS_UNIT)';

             execute immediate
            'ALTER TABLE RI_PO_LINE_ITEM MODIFY PO_LINE_STATUS VARCHAR2(1 CHAR) DEFAULT ''O''';

            -- Table Name : SR_RECEIVER changes ---
             execute immediate
            'ALTER TABLE SR_RECEIVER MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
             'DROP INDEX SR_RECEIVER002';

            begin
            execute immediate 'ALTER TABLE SR_RECEIVER MODIFY RECEIVER_NUM VARCHAR2(50 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            execute immediate
            'CREATE INDEX SR_RECEIVER002 ON SR_RECEIVER (RECEIVER_NUM)';

            execute immediate
            'UPDATE SR_RECEIVER SET SHIPMENT_NUM = 1 WHERE SHIPMENT_NUM IS NULL';

            begin
            execute immediate 'ALTER TABLE SR_RECEIVER MODIFY SHIPMENT_NUM NUMBER(10,0) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            -- Table Name : G_PROJECT changes ---
            execute immediate
            'ALTER TABLE G_PROJECT MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            -- Table Name : G_REPAIR_ORDERS changes ---
            execute immediate
            'ALTER TABLE G_REPAIR_ORDERS MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            -- Table Name : G_ROUTE_CODE changes ---

            execute immediate
            'ALTER TABLE G_ROUTE_CODE MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE G_ROUTE_CODE MODIFY SUPERSEDE_PREV VARCHAR2(1 CHAR) DEFAULT ''F''';

             execute immediate
            'ALTER TABLE G_ROUTE_CODE MODIFY ROUTE_TYPE VARCHAR2(1 CHAR) DEFAULT ''S''';

             execute immediate
            'ALTER TABLE G_ROUTE_CODE MODIFY ROUTE_NUMBER NUMBER(10,0) DEFAULT ''1''';

            execute immediate
            'ALTER TABLE G_ROUTE_CODE MODIFY ROUTING_SEQUENCE_ID NUMBER(10,0) DEFAULT ''-1''';


            -- Table Name : STG_SN_TRANSACTIONS changes ---
            begin
            execute immediate 'ALTER TABLE STG_SN_TRANSACTIONS MODIFY SUBINVENTORY VARCHAR2(20 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;
            -- Table Name : G_VENDOR changes ---
            execute immediate
            'ALTER TABLE G_VENDOR MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE G_VENDOR MODIFY SUBTIER_TYPE VARCHAR2(1 CHAR) DEFAULT ''P''';

            -- Table Name : G_VENDOR_SITES changes ---

            execute immediate
            'ALTER TABLE G_VENDOR_SITES MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE G_VENDOR_SITES MODIFY USE_FOR_REPORTS VARCHAR2(1 CHAR) DEFAULT ''F''';

            -- Table Name : G_WORK_ORDERS changes ---

             execute immediate
            'ALTER TABLE G_WORK_ORDERS MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE G_WORK_ORDERS MODIFY SUBTIER_TYPE VARCHAR2(1 CHAR) DEFAULT ''P''';

             execute immediate
            'ALTER TABLE G_WORK_ORDERS MODIFY WORK_ORDER_STATUS VARCHAR2(3 CHAR) DEFAULT ''REL''';

             execute immediate
            'ALTER TABLE G_WORK_ORDERS MODIFY WORK_ORDER_NOTE_MTSN NUMBER(10,0) DEFAULT ''0''';

            -- Table Name : STG_WORK_ORDER_CUSTOMER changes ---

            begin
            execute immediate 'ALTER TABLE STG_WORK_ORDER_CUSTOMER MODIFY WORK_ORDER VARCHAR2(240 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            -- Table Name : STG_WORK_ORDER_OPERATION_STEPS changes ---
            begin
            execute immediate 'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY STEP_ORDER NUMBER(10,0) NOT NULL';
             exception
                when already_not_null then
                NULL;
	        end;

            begin
            execute immediate 'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY OPERATION_CODE VARCHAR2(15 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            begin
            execute immediate 'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY OPERATION_STATUS VARCHAR2(10 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            execute immediate
            'UPDATE STG_WORK_ORDER_OPERATION_STEPS SET STEP_ORDER_SUB = 0 WHERE STEP_ORDER_SUB IS NULL';

            begin
            execute immediate 'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY STEP_ORDER_SUB NUMBER(10,0) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            -- Table Name : G_WORK_ORDER_OPERATION_STEPS changes ----

            execute immediate
            'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY ALT_OPERATION VARCHAR2(1 CHAR) DEFAULT ''N''';

             execute immediate
            'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY LAUNCH_EXTERNAL_TYPE VARCHAR2(1 CHAR) DEFAULT ''N''';

            execute immediate
            'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY OP_CONTROL_INSPECTION VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY OP_CONTROL_MANUFACTURING VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY OP_CONTROL_OSP VARCHAR2(1 CHAR) DEFAULT ''F''';

            -- Table Name : G_WORK_ORDERS_PICK_LIST changes ---

            execute immediate
            'ALTER TABLE G_WORK_ORDERS_PICK_LIST MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

            -- Table Name : STG_SPECIFIC_CRITERIA changes ---

            begin
            execute immediate 'ALTER TABLE STG_SPECIFIC_CRITERIA MODIFY OPERATION_CODE VARCHAR2(15 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            begin
            execute immediate 'ALTER TABLE STG_SPECIFIC_CRITERIA MODIFY PRELOAD_QTY_TYPE VARCHAR2(1 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            begin
            execute immediate 'ALTER TABLE STG_SPECIFIC_CRITERIA MODIFY PROCESS_CODE VARCHAR2(20 char) NOT NULL';
            exception
                when already_not_null then
                NULL;
	        end;

            -- Table Name : IP_CRITERIA changes ---

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY MEASUREMENT_REQ VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY PLAN_CODE VARCHAR2(1 CHAR) DEFAULT ''%''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY FIRSTARTICLE VARCHAR2(1 CHAR) DEFAULT ''F''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY LOT_BY_LOT VARCHAR2(1 CHAR) DEFAULT ''T''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY REWORK VARCHAR2(1 CHAR) DEFAULT ''F''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY PERCENT_QTY NUMBER(10,0) DEFAULT ''100''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY ENGINEERING VARCHAR2(1 CHAR) DEFAULT ''F''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY PERIOD_TYPE VARCHAR2(1 CHAR) DEFAULT ''N''';

            execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY ACCOUNTABILITY VARCHAR2(1 CHAR) DEFAULT ''C''';

            execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY MEASUREMENT_TYPE VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY TOLERANCE_TYPE VARCHAR2(1 CHAR) DEFAULT ''D''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY TOOL_NUMBERS_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY ALLOW_ATTRIBUTE_SPECS VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY REQUIRE_REVISION VARCHAR2(1 CHAR) DEFAULT ''F''';

             execute immediate
            'ALTER TABLE IP_CRITERIA MODIFY PRVNT_IF_PRIOR_CRIT_INCMP VARCHAR2(1 CHAR) DEFAULT ''F''';

             begin
             execute immediate 'ALTER TABLE IP_CRITERIA MODIFY CRIT_CODE VARCHAR2(20 char) NOT NULL';
             exception
                when already_not_null then
                NULL;
             end;


            -- Table Name : RI_CRITERIA changes ---

             execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY MEASUREMENT_REQ VARCHAR2(1 CHAR) DEFAULT ''F''';

             execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY FIRSTARTICLE VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY ENGINEERING VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY LOT_BY_LOT VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY PERIODIC_INSP VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY PERCENT_QTY NUMBER(10,0) DEFAULT ''100''';

             execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY APPLIES_TO_CERTIFY VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY SOURCE_INSP VARCHAR2(1 CHAR) DEFAULT ''F''';

            execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';

             execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY ACCOUNTABILITY VARCHAR2(1 CHAR) DEFAULT ''C''';

             execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY MEASUREMENT_TYPE VARCHAR2(1 CHAR) DEFAULT ''A''';

            execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY TOLERANCE_TYPE VARCHAR2(1 CHAR) DEFAULT ''D''';

             execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY TOOL_NUMBERS_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F''';

             execute immediate
            'ALTER TABLE RI_CRITERIA MODIFY ALLOW_ATTRIBUTE_SPECS VARCHAR2(1 CHAR) DEFAULT ''F''';


            -- Table Name : G_WORK_ORDERS_PICK_LIST changes ---

             execute immediate
            'ALTER TABLE RI_RECORD MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';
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
