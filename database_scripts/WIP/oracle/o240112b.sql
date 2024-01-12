/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/12/2024
   versions: 10.18
   issue: 2059249
   desc: script to modify default value and drop column
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o240112b';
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
	
-- ----------------------------------------------------------------------------------------------------------------
-- Asif starts here
  -- Table: FME_TYPE
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE MODIFY REQ_TASK_ACTION_DUE_DATE DEFAULT ''T''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE MODIFY SEND_TASK_EMAIL_ASSIGNED DEFAULT ''T''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE MODIFY SEND_TASK_EMAIL_PRIOR DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: FME_TYPE_HIST
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE_HIST MODIFY REQ_TASK_ACTION_DUE_DATE DEFAULT ''T''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE_HIST MODIFY SEND_TASK_EMAIL_ASSIGNED DEFAULT ''T''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE_HIST MODIFY SEND_TASK_EMAIL_PRIOR DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE_HIST MODIFY AUTO_ASSIGN_AUTHOR_WA DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE_HIST MODIFY AUTO_ASSIGN_AUTHOR_WCL DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE FME_TYPE_HIST MODIFY USE_EMAIL_FOR_FME DEFAULT ''T''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_BUSINESS_UNIT
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT MODIFY ACTIVATE_WO_GROUP_PROCESSING DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT MODIFY ACTIVATE_OP_WITNESS DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_CHAR_MANAGEMENT
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_CHAR_MANAGEMENT MODIFY PERCENT_QTY DEFAULT 100';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_CHAR_MANAGEMENT_HIST
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_CHAR_MANAGEMENT_HIST MODIFY PERCENT_QTY DEFAULT 100';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_CHAR_MNGMNT_BUBBLES
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_CHAR_MNGMNT_BUBBLES MODIFY PAGE_NO DEFAULT 1';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_CHAR_MNGMNT_BUBBLES_HIST
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST MODIFY PAGE_NO DEFAULT 1';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_DASHBOARD_CONFIG_WEB
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_DASHBOARD_CONFIG_WEB MODIFY IS_DEFINED DEFAULT ''T''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_MANUFACTURING_PLAN
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN MODIFY ROUTE_NUMBER DEFAULT 1';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_MANUFACTURING_PLAN_AUDIT
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT MODIFY ROUTE_NUMBER DEFAULT 1';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_PLANNING_APPROVAL_TYPE
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_PLANNING_APPROVAL_TYPE MODIFY REQUIRE_COMPLETE_CM DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_SETUP  
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_SETUP MODIFY NON_PROD_MEGA_COLOR DEFAULT ''#364150''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_UI_ELEMENTS
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_UI_ELEMENTS MODIFY CARRY_FORWARD_DATA DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: G_WORK_ORDER_OPERATION_STEPS
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY PLAN_NUMBER DEFAULT 0';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;
    
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY PLAN_REVISION DEFAULT 0';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;
    
  -- Table: G_WORK_ORDERS
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDERS MODIFY ROUTE_NUMBER DEFAULT 1';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;
  
  -- Table: G_WORK_ORDERS_AUDIT 
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY ROUTE_NUMBER DEFAULT 1';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: RI_PWADMIN
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_PWADMIN MODIFY ALW_APPROVE_INSP DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: RI_SETUP
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_SETUP MODIFY LOCATION_ACCEPT_VALIDATE DEFAULT ''O''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: RSK_TYPE
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE RSK_TYPE MODIFY EDIT_OWNER_WO_REVERSE DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE RSK_TYPE MODIFY STATUS_FOR_TASK_EMAIL DEFAULT ''P''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: RSK_TYPE_HIST
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE RSK_TYPE_HIST MODIFY EDIT_OWNER_WO_REVERSE DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE RSK_TYPE_HIST MODIFY STATUS_FOR_TASK_EMAIL DEFAULT ''P''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: SN_SETUP
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_SETUP MODIFY PRVNT_DEV_APPR_INCOMP_WO_ROUTE DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: STG_ASL_STATUS
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_ASL_STATUS MODIFY STATUS DEFAULT ''A''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: STG_SN_CONFIG
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRANS_TYPE DEFAULT ''A''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

  -- Table: DATA_SEGMENT_SUP_OVERRIDE
    BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE DATA_SEGMENT_SUP_OVERRIDE MODIFY DATE_APPROVED DATE';
		EXCEPTION
			WHEN column_not_exists THEN
			  NULL;
		END;

  -- Table: DM_TYPE_EXT
    BEGIN
			Execute IMMEDIATE 'ALTER TABLE DM_TYPE_EXT MODIFY REQUIRE_COMPLETE_CM DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;
    
-- Asif ends here
------------------------------------------------------------------------------------------------------------------------------------------------

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE AM_TYPE_EXT MODIFY NOTI_TEMPLT_WARN_USER DEFAULT ''DEFAULT AM NOTIFICATION TEMPLATE''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE AM_TYPE_EXT MODIFY NOTI_TEMPLT_ASSIGNED DEFAULT ''DEFAULT AM NOTIFICATION TEMPLATE''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE AM_TYPE_EXT MODIFY NOTI_TEMPLT_TO_BE_AUDITED DEFAULT ''DEFAULT AM NOTIFICATION TEMPLATE''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE AM_TYPE_EXT MODIFY NOTI_TEMPLT_ESCALATION DEFAULT ''DEFAULT AM NOTIFICATION TEMPLATE''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE AM_TYPE_EXT MODIFY USE_AM_TYPE_PASS_FAIL_CODE_REL DEFAULT ''F''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_SETUP MODIFY NON_PROD_MEGA_COLOR DEFAULT ''#364150''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_ALT_ITEM MODIFY R_STATUS DEFAULT ''A''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_ALT_ITEM MODIFY TRANS_TYPE DEFAULT ''A''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_ALT_ITEM MODIFY PREFERRED_PART DEFAULT ''T''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_ALT_ITEM MODIFY HOST_MRP_TYPE DEFAULT ''TIPQA''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY RELEASE_NUM DEFAULT 0';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY SHIPMENT_NUM DEFAULT 1';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY PO_LINE_STATUS DEFAULT ''O''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY PURCHASE_TYPE DEFAULT ''O''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY R_STATUS DEFAULT ''A''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY TRANS_TYPE DEFAULT ''A''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY HOST_MRP_TYPE DEFAULT ''TIPQA''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;


		-- RSK_PWADMIN
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE RSK_PWADMIN MODIFY ALW_OVERRIDE_CA_REQ DEFAULT ''T''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		-- SPC_WECO_SETUP
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SPC_WECO_SETUP MODIFY WECO_9_SUCC_IN_ZONE_C DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
    --SN_SETUP
		BEGIN
		Execute Immediate 'ALTER TABLE SN_SETUP DROP COLUMN ALW_OVERCONSUM_WOPL_UPD_CONFIG';
	  EXCEPTION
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