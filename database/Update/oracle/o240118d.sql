/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/18/2024
   versions: 10.18
   issue: 2059249
   desc: drop and add primary key constraints
	
*/


DECLARE 
  filename varchar(10);
  cName varchar2(255 char);
  res NUMBER;
  no_data_found EXCEPTION;
  primary_key_exist EXCEPTION;
  object_not_exists EXCEPTION;
  object_exists EXCEPTION;
	duplicate_keys_found EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(primary_key_exist, -2260);
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
  PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);


BEGIN
  filename := 'o240118d';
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
    --G_AUTO_LEVEL_EXT
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'G_AUTO_LEVEL_EXT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table G_AUTO_LEVEL_EXT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX G_AUTO_LEVEL_EXT001';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE G_AUTO_LEVEL_EXT ADD CONSTRAINT G_AUTO_LEVEL_EXT_PK PRIMARY KEY (G_AUTO_LEVEL_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- AC_EXPORT_LICENSE
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'AC_EXPORT_LICENSE' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table AC_EXPORT_LICENSE drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX AC_EXPORT_LICENSE_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE AC_EXPORT_LICENSE ADD CONSTRAINT AC_EXPORT_LICENSE_PK PRIMARY KEY (AC_EXPORT_LICENSE_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- AC_EXPORT_LICENSE_AUDIT
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'AC_EXPORT_LICENSE_AUDIT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table AC_EXPORT_LICENSE_AUDIT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX AC_EXPORT_LICENSE_AUDIT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE AC_EXPORT_LICENSE_AUDIT ADD CONSTRAINT AC_EXPORT_LICENSE_AUDIT_PK PRIMARY KEY (AC_EXPORT_LICENSE_AUDIT_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- AC_EXPORT_LICENSE_DETAIL
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'AC_EXPORT_LICENSE_DETAIL' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table AC_EXPORT_LICENSE_DETAIL drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX AC_EXPORT_LICENSE_DETAIL_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE AC_EXPORT_LICENSE_DETAIL ADD CONSTRAINT AC_EXPORT_LICENSE_DETAIL_PK PRIMARY KEY (AC_EXPORT_LICENSE_DETAIL_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- AC_EXPORT_LICENSE_DETAIL_AUDIT
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'AC_EXPORT_LICENSE_DETAIL_AUDIT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table AC_EXPORT_LICENSE_DETAIL_AUDIT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX AC_EXPORT_LIC_DETAIL_AUDIT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE AC_EXPORT_LICENSE_DETAIL_AUDIT ADD CONSTRAINT AC_EXPORT_LIC_DETAIL_AUDIT_PK PRIMARY KEY (AC_EXPORT_LIC_DETAIL_AUDIT_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- AC_GRP_TO_ATTACH
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'AC_GRP_TO_ATTACH' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table AC_GRP_TO_ATTACH drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX AC_GRP_TO_ATTACH_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE AC_GRP_TO_ATTACH ADD CONSTRAINT AC_GRP_TO_ATTACH_PK PRIMARY KEY (AC_GRP_TO_ATTACH_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- AC_ID_COUNTRY_CODE_REL
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'AC_ID_COUNTRY_CODE_REL' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table AC_ID_COUNTRY_CODE_REL drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX AC_ID_COUNTRY_CODE_REL_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE AC_ID_COUNTRY_CODE_REL ADD CONSTRAINT AC_ID_COUNTRY_CODE_REL_PK PRIMARY KEY (AC_ID_COUNTRY_CODE_REL_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- AC_ID_COUNTRY_CODE_REL_AUDIT
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'AC_ID_COUNTRY_CODE_REL_AUDIT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table AC_ID_COUNTRY_CODE_REL_AUDIT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX AC_ID_CNTRY_CODE_REL_AUDIT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE AC_ID_COUNTRY_CODE_REL_AUDIT ADD CONSTRAINT AC_ID_CNTRY_CODE_REL_AUDIT_PK PRIMARY KEY (AC_ID_CNTRY_CODE_REL_AUDIT_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- AC_PERSONNEL_TITLE
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'AC_PERSONNEL_TITLE' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table AC_PERSONNEL_TITLE drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;


    BEGIN
    Execute IMMEDIATE 'DROP INDEX AC_PERSONNEL_TITLE_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    
    BEGIN
      Execute Immediate 'ALTER TABLE AC_PERSONNEL_TITLE ADD CONSTRAINT AC_PERSONNEL_TITLE_PK PRIMARY KEY (AC_PERSONNEL_TITLE_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- CA_6M_POPUP
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'CA_6M_POPUP' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table CA_6M_POPUP drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
    Execute IMMEDIATE 'DROP INDEX CA_6M_POPUP_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE CA_6M_POPUP ADD CONSTRAINT CA_6M_POPUP_PK PRIMARY KEY (CA_6M_POPUP_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- SR_VENDOR_RATE_ACTIVITY
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'SR_VENDOR_RATE_ACTIVITY' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table SR_VENDOR_RATE_ACTIVITY drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
    Execute IMMEDIATE 'DROP INDEX SR_VENDOR_RATE_ACTIVITY_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE SR_VENDOR_RATE_ACTIVITY ADD CONSTRAINT SR_VENDOR_RATE_ACTIVITY_PK PRIMARY KEY (SR_VENDOR_RATE_ACTIVITY_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    -- SR_VENDOR_RATE_QM
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'SR_VENDOR_RATE_QM' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table SR_VENDOR_RATE_QM drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
    Execute IMMEDIATE 'DROP INDEX SR_VENDOR_RATE_QM_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE SR_VENDOR_RATE_QM ADD CONSTRAINT SR_VENDOR_RATE_QM_PK PRIMARY KEY (SR_VENDOR_RATE_QM_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    
    -- G_OPERATION_EXT
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'G_OPERATION_EXT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table G_OPERATION_EXT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
    Execute IMMEDIATE 'DROP INDEX G_OPERATION_EXT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE G_OPERATION_EXT ADD CONSTRAINT G_OPERATION_EXT_PK PRIMARY KEY (OPERATION_EXT_ID)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;

    BEGIN
        Execute IMMEDIATE 'CREATE UNIQUE INDEX G_OPERATION_EXT001 ON G_OPERATION_EXT (OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT)';
    EXCEPTION
    WHEN object_exists THEN
        NULL;
    WHEN duplicate_keys_found THEN
        RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION_EXT table has multiple records for OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
    END;


    -- STG_ALT_ITEM
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'STG_ALT_ITEM' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table STG_ALT_ITEM drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
    Execute IMMEDIATE 'DROP INDEX STG_ALT_ITEM_ID';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    

    BEGIN
    Execute IMMEDIATE 'DROP INDEX STG_ALT_ITEM_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE STG_ALT_ITEM ADD CONSTRAINT STG_ALT_ITEM_PK PRIMARY KEY (STG_ALT_ITEM_ID)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    --STG_PO_LINE_ITEM
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'STG_PO_LINE_ITEM' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table STG_PO_LINE_ITEM drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
        Execute IMMEDIATE 'DROP INDEX STG_PO_LINE_ITEME_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;

    BEGIN
        Execute IMMEDIATE 'DROP INDEX STG_PO_LINE_ITEM_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;

    BEGIN
        Execute IMMEDIATE 'ALTER TABLE STG_PO_LINE_ITEM ADD CONSTRAINT STG_PO_LINE_ITEM_PK PRIMARY KEY (PO_LINE_ITEM_ID)';
    EXCEPTION
    WHEN primary_key_exist THEN
        NULL;
    END;


    --G_CLASS_CODE_EXT
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'G_CLASS_CODE_EXT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table G_CLASS_CODE_EXT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
    Execute IMMEDIATE 'DROP INDEX G_CLASS_CODE_EXT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE G_CLASS_CODE_EXT ADD CONSTRAINT G_CLASS_CODE_EXT_PK PRIMARY KEY (G_CLASS_CODE_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    --SN_SPEC_INSTRUCTIONS_EXT
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'SN_SPEC_INSTRUCTIONS_EXT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table SN_SPEC_INSTRUCTIONS_EXT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
    Execute IMMEDIATE 'DROP INDEX SN_SPEC_INSTRUCTIONS_EXT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD CONSTRAINT SN_SPEC_INSTRUCTIONS_EXT_PK PRIMARY KEY (SN_SPEC_INSTRUCTIONS_PK)';
      EXCEPTION
      WHEN primary_key_exist THEN
          NULL;
    END;


    --G_AGENT_LOG
    BEGIN
    SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'G_AGENT_LOG' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table G_AGENT_LOG drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
      Execute IMMEDIATE 'DROP INDEX G_AGENT_LOG_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;

    BEGIN
      Execute IMMEDIATE 'DROP INDEX G_AGENT_LOG_ID_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;
      
    BEGIN
      Execute Immediate 'ALTER TABLE G_AGENT_LOG ADD CONSTRAINT G_AGENT_LOG_ID_PK PRIMARY KEY (LOG_ID)';
    EXCEPTION
    WHEN primary_key_exist THEN
      NULL;
    END;


    --G_EMAIL_MSG
    BEGIN
    SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'G_EMAIL_MSG' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table G_EMAIL_MSG drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
      Execute IMMEDIATE 'DROP INDEX G_EMAIL_MSG_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;
      
    BEGIN
      Execute Immediate 'ALTER TABLE G_EMAIL_MSG ADD CONSTRAINT G_EMAIL_MSG_PK PRIMARY KEY (G_EMAIL_MSG_PK)';
    EXCEPTION
    WHEN primary_key_exist THEN
      NULL;
    END;


    --RI_CLAUSE_TO_CRIT_EXT
    BEGIN
    SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'RI_CLAUSE_TO_CRIT_EXT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table RI_CLAUSE_TO_CRIT_EXT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
      Execute IMMEDIATE 'DROP INDEX RI_CLAUSE_TO_CRIT_EXT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;
      
    BEGIN
      Execute Immediate 'ALTER TABLE RI_CLAUSE_TO_CRIT_EXT ADD CONSTRAINT RI_CLAUSE_TO_CRIT_EXT_PK PRIMARY KEY (RI_CLAUSE_TO_CRIT_PK)';
    EXCEPTION
    WHEN primary_key_exist THEN
      NULL;
    END;


    --RI_COMM_TO_CRIT_EXT
    BEGIN
    SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'RI_COMM_TO_CRIT_EXT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table RI_COMM_TO_CRIT_EXT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
      Execute IMMEDIATE 'DROP INDEX RI_COMM_TO_CRIT_EXT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;
      
    BEGIN
      Execute Immediate 'ALTER TABLE RI_COMM_TO_CRIT_EXT ADD CONSTRAINT RI_COMM_TO_CRIT_EXT_PK PRIMARY KEY (RI_COMM_TO_CRIT_PK)';
    EXCEPTION
    WHEN primary_key_exist THEN
      NULL;
    END;


    --RI_COMM_TO_CRIT_EXT
    BEGIN
    SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'RI_COMM_TO_CRIT_EXT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table RI_COMM_TO_CRIT_EXT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
      Execute IMMEDIATE 'DROP INDEX RI_COMM_TO_CRIT_EXT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;
      
    BEGIN
      Execute Immediate 'ALTER TABLE RI_COMM_TO_CRIT_EXT ADD CONSTRAINT RI_COMM_TO_CRIT_EXT_PK PRIMARY KEY (RI_COMM_TO_CRIT_PK)';
    EXCEPTION
    WHEN primary_key_exist THEN
      NULL;
    END;


    --RI_PGRP_TO_CRIT_EXT
    BEGIN
    SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'RI_PGRP_TO_CRIT_EXT' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table RI_PGRP_TO_CRIT_EXT drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
      Execute IMMEDIATE 'DROP INDEX RI_PGRP_TO_CRIT_EXT_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;
      
    BEGIN
      Execute Immediate 'ALTER TABLE RI_PGRP_TO_CRIT_EXT ADD CONSTRAINT RI_PGRP_TO_CRIT_EXT_PK PRIMARY KEY (RI_PGRP_TO_CRIT_PK)';
    EXCEPTION
    WHEN primary_key_exist THEN
      NULL;
    END;


    --STG_INV_TRANSACTIONS
    BEGIN
    SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'STG_INV_TRANSACTIONS' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table STG_INV_TRANSACTIONS drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN
        NULL;
    END;

    BEGIN
      Execute IMMEDIATE 'DROP INDEX STG_INV_TRANSACTION_PK';
    EXCEPTION
    WHEN object_not_exists THEN
      NULL;
    END;
      
    BEGIN
      Execute Immediate 'ALTER TABLE STG_INV_TRANSACTIONS ADD CONSTRAINT STG_INV_TRANSACTION_PK PRIMARY KEY (STG_INV_TRANSACTION_ID)';
    EXCEPTION
    WHEN primary_key_exist THEN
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