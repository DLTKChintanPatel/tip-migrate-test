/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/12/2023
   versions: 10.17.1
   issue: 2019372
   desc: Change default value of the columns REQUIRE_COMPLETE_CM, NON_PROD_MEGA_COLOR in the DM_TYPE_EXT_HIST, G_SETUP tables.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231012f';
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
			Execute IMMEDIATE 'ALTER TABLE G_DASHBOARD_CONFIG_WEB MODIFY IS_DEFINED DEFAULT ''T''';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_PLANNING_APPROVAL_TYPE MODIFY REQUIRE_COMPLETE_CM DEFAULT ''T''';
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
			Execute IMMEDIATE 'ALTER TABLE RI_PWADMIN MODIFY ALW_APPROVE_INSP DEFAULT ''F''';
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
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY RELEASE_NUM DEFAULT '0'';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM MODIFY SHIPMENT_NUM DEFAULT '1'';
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





		-- RI_PWADMIN
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_PWADMIN MODIFY ALW_APPROVE_INSP DEFAULT ''F''';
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