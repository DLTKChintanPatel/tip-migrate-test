/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Nahid Hossain
   date: 06/07/2024
   versions: 10.18.2
   issue: 2158573
   desc:  script to add indexes

*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  duplicate_keys_found EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);
BEGIN
  filename := 'o240607c';
  res := update_begin_step(filename, '10.18.2');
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

        -- CA_6M_POPUP Cut
        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CA_6M_POPUP_PK ON CA_6M_POPUP (CA_6M_POPUP_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. CA_6M_POPUP table has multiple records for CA_6M_POPUP_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

        -- G_DM_VENDOR_REL_HIST
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_DM_VENDOR_REL_HIST001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX G_DM_VENDOR_REL_HIST001 ON G_DM_VENDOR_REL_HIST (SUPPLIER, SITE_CODE, BUSINESS_UNIT, G_DM_VENDOR_REL_PK, SUPPLIER_REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

	        
		--AC_ID_ASSOCIATION
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX AC_ID_ASSOCIATION002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_ID_ASSOCIATION002 ON AC_ID_ASSOCIATION (LOGINID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;



		--AC_ID_ASSOCIATION_AUDIT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX AC_ID_ASSOCIATION_AUDIT002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_ID_ASSOCIATION_AUDIT002 ON AC_ID_ASSOCIATION_AUDIT (LOGINID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;



		--AM_CUSTOM_DATA
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX AM_CUSTOM_DATA001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA (BUSINESS_UNIT, AMSN, ELEMENT_ID, SCREEN_NAME, REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		--CM_APPROVALS
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX CM_APPROVALS001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CM_APPROVALS001 ON CM_APPROVALS ( CM_TYPE, GROUP_ID, LOCATE_CODE, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. CM_APPROVALS table has multiple records for CM_TYPE, GROUP_ID, LOCATE_CODE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;



		--CM_TYPE_TASK_PLAN_TMPLT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX CM_TYPE_TASK_PLAN_TMPLT001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CM_TYPE_TASK_PLAN_TMPLT001 ON CM_TYPE_TASK_PLAN_TMPLT ( CM_TYPE, TEMPLATE_NAME, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. CM_TYPE_TASK_PLAN_TMPLT table has multiple records for CM_TYPE, TEMPLATE_NAME, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;



		--CM_TYPE_RPT_TYPE_REL
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX CM_TYPE_RPT_TYPE_REL001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CM_TYPE_RPT_TYPE_REL001 ON CM_TYPE_RPT_TYPE_REL ( CM_TYPE, CM_RPT_TYPE, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. CM_TYPE_RPT_TYPE_REL table has multiple records for CM_TYPE, CM_RPT_TYPE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;



	  	--EXTERNAL_CLOCK_DATA
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX EXTERNAL_CLOCK_DATA_PK ON EXTERNAL_CLOCK_DATA (EXTERNAL_CLOCK_DATA_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. EXTERNAL_CLOCK_DATA table has multiple records for EXTERNAL_CLOCK_DATA_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;


        --G_MANUFACTURING_CHANGE_RECORD
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_MANUFACTURING_CHANGE_REC';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_MANUFACTURING_CHANGE_REC001 ON G_MANUFACTURING_CHANGE_RECORD (PLAN_NUMBER, PLAN_REVISION, CHANGE_EVENT, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_MANUFACTURING_CHANGE_RECORD table has multiple records for PLAN_NUMBER, PLAN_REVISION, CHANGE_EVENT, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;


        --G_OPERATION
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX GOPERATION001 ON G_OPERATION (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION table has multiple records for OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;



        --G_OPERATION_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_OPERATION_HIST001 ON G_OPERATION_HIST (OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION_HIST table has multiple records for OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
        
        
        --G_OPERATION_TO_SKILL
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_OPERATION_TO_SKILL001 ON G_OPERATION_TO_SKILL (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, SKILL_LEVEL, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION_TO_SKILL table has multiple records for OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, SKILL_LEVEL, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
        

        --G_OPERATION_TO_SN_DEFECT
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_OPERATION_TO_SN_DEFECT001 ON G_OPERATION_TO_SN_DEFECT (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION_TO_SN_DEFECT table has multiple records for OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

	
		--IP_SKIP_LOT
		BEGIN
            Execute IMMEDIATE 'CREATE INDEX IP_SKIP_LOT001 ON IP_SKIP_LOT (PART_GROUP, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX IP_SKIP_LOT002 ON IP_SKIP_LOT (PART_NUMBER, PART_REVISION, OPERATION_CODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;
		
		
		--IP_SKIP_LOT_AUDIT
		BEGIN
            Execute IMMEDIATE 'CREATE INDEX IP_SKIP_LOT_AUDIT1 ON IP_SKIP_LOT_AUDIT (PART_GROUP, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX IP_SKIP_LOT_AUDIT2 ON IP_SKIP_LOT_AUDIT (PART_NUMBER, PART_REVISION, OPERATION_CODE, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;
		
        
        --MATERIAL_EXPIR_SUP_OVERRIDE
        BEGIN
            Execute IMMEDIATE 'CREATE INDEX MATERIAL_EXPIR_SUP_OVERRIDE_01 ON MATERIAL_EXPIR_SUP_OVERRIDE (MOD_LINK_FROM, MOD_LINK_PK, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;
        
        
        
        --Q_SAVED_QUERY_AC_ID_REL
        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX Q_SAVED_QUERY_AC_ID_REL_PK ON Q_SAVED_QUERY_AC_ID_REL (Q_SAVED_QUERY_AC_ID_REL_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. Q_SAVED_QUERY_AC_ID_REL table has multiple records for Q_SAVED_QUERY_AC_ID_REL_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
        
        --Q_SAVED_QUERY_SEC_GRP_REL
        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX Q_SAVED_QUERY_SEC_GRP_REL_PK ON Q_SAVED_QUERY_SEC_GRP_REL (Q_SAVED_QUERY_SEC_GRP_REL_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. Q_SAVED_QUERY_SEC_GRP_REL table has multiple records for Q_SAVED_QUERY_SEC_GRP_REL_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
        
        --RI_CLAUSE_TO_CRIT_EXT
        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX RI_CLAUSE_TO_CRIT_EXT_PK ON RI_CLAUSE_TO_CRIT_EXT (RI_CLAUSE_TO_CRIT_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. RI_CLAUSE_TO_CRIT_EXT table has multiple records for RI_CLAUSE_TO_CRIT_PK. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
		
		
		--SR_P_CODES
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX SR_P_CODES002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX SR_P_CODES002 ON SR_P_CODES (PROCESS_CODE, SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;


        --SR_P_CODES_HIST
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX SR_P_CODES_HIST001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX SR_P_CODES_HIST001 ON SR_P_CODES_HIST (SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT, SR_P_CODES_PK, SUPPLIER_REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

        BEGIN
		    Execute IMMEDIATE 'DROP INDEX SR_P_CODES_HIST002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX SR_P_CODES_HIST002 ON SR_P_CODES_HIST (BUSINESS_UNIT, PROCESS_CODE, SUPPLIER_NUMBER, SITE_CODE)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;


        --STG_GT_CAL_RESULT
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX STG_GT_CAL_RESULT_PK ON STG_GT_CAL_RESULT (STG_GT_CAL_RESULT_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. STG_GT_CAL_RESULT table has multiple records for STG_GT_CAL_RESULT_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;


        --STG_GT_CAL_STD_USED
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX STG_GT_CAL_STD_USED_PK ON STG_GT_CAL_STD_USED (STG_GT_CAL_STD_USED_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. STG_GT_CAL_STD_USED table has multiple records for STG_GT_CAL_STD_USED_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;


        --STG_PERSONNEL_BUM_JOB
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX STG_PERSONNEL_BUM_JOB_PK ON STG_PERSONNEL_BUM_JOB (PERSONNEL_BUM_JOB_ID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. STG_PERSONNEL_BUM_JOB table has multiple records for PERSONNEL_BUM_JOB_ID. This cannot be corrected by the script and need user intervention to manually correct.');
        END;


        --STG_WORK_CENTER
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX STG_WORK_CENTER001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX STG_WORK_CENTER001 ON STG_WORK_CENTER (BUSINESS_UNIT, TRANS_TYPE, R_STATUS)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;


        
        --TCM_INVENTORY
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX TCM_INVENTORY0001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX TCM_INVENTORY0001 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, PART_NUMBER ,BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. TCM_INVENTORY table has multiple records for INVENTORY_ITEM_NUMBER, PART_NUMBER ,BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;

		--G_VENDOR_SUBTIERS_HIST
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_VENDOR_SUBTIERS_HIST001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX G_VENDOR_SUBTIERS_HIST001 ON G_VENDOR_SUBTIERS_HIST (G_VENDOR_SITES_PK, G_VENDOR_PK, SITE_SUPPLIER_REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

        --Q_SAVED_QUERY_SEC_GRP_REL
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX Q_SAVED_QUERY_SEC_GRP_REL001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX Q_SAVED_QUERY_SEC_GRP_REL001 ON Q_SAVED_QUERY_SEC_GRP_REL (Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. Q_SAVED_QUERY_SEC_GRP_REL table has multiple records for Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;


        --SN_BOM_UPPER
        BEGIN
			execute immediate 'CREATE INDEX SN_BOM_UPPER003 ON SN_BOM_UPPER (UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
        WHEN column_list_indexed THEN
            NULL;
		END;

        BEGIN
			execute immediate 'CREATE UNIQUE INDEX SN_BOM_LOWER_PK ON SN_BOM_LOWER (SN_BOM_LOWER_PK)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
        WHEN column_list_indexed THEN
            NULL;
        WHEN duplicate_keys_found THEN
            RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. SN_BOM_LOWER table has multiple records for SN_BOM_LOWER_PK. This cannot be corrected by the script and need user intervention to manually correct.');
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