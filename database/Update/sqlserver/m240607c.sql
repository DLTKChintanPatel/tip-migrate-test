/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Nahid Hossain
   date: 06/07/2024
   versions: 10.18.2
   issue: 2158573
   desc:  script to add indexes
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @dupKey int
select @filename = 'm240607c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.2';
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

    --AC_ID_ASSOCIATION
	set @ex = dbo.indexExists('AC_ID_ASSOCIATION', 'AC_ID_ASSOCIATION002');
	if @ex > 0
	begin
        DROP INDEX AC_ID_ASSOCIATION002 ON AC_ID_ASSOCIATION;
	end;
    SET @ex = dbo.indexExists('AC_ID_ASSOCIATION', 'AC_ID_ASSOCIATION002');
    IF @ex < 1
    BEGIN
        CREATE INDEX AC_ID_ASSOCIATION002 ON AC_ID_ASSOCIATION (LOGINID);
    END;


    --AC_ID_ASSOCIATION_AUDIT
	set @ex = dbo.indexExists('AC_ID_ASSOCIATION_AUDIT', 'AC_ID_ASSOCIATION_AUDIT002');
	if @ex > 0
	begin
        DROP INDEX AC_ID_ASSOCIATION_AUDIT002 ON AC_ID_ASSOCIATION_AUDIT;
	end;
    SET @ex = dbo.indexExists('AC_ID_ASSOCIATION_AUDIT', 'AC_ID_ASSOCIATION_AUDIT002');
    IF @ex < 1
    BEGIN
        CREATE INDEX AC_ID_ASSOCIATION_AUDIT002 ON AC_ID_ASSOCIATION_AUDIT (LOGINID);
    END;


    --AM_CUSTOM_DATA
	set @ex = dbo.indexExists('AM_CUSTOM_DATA', 'AM_CUSTOM_DATA001');
	if @ex > 0
	begin
        DROP INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA;
	end;
    SET @ex = dbo.indexExists('AM_CUSTOM_DATA', 'AM_CUSTOM_DATA001');
    IF @ex < 1
    BEGIN
        CREATE INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA (BUSINESS_UNIT, AMSN, ELEMENT_ID, SCREEN_NAME, REVISION);
    END;

    --CA_6M_POPUP
    SET @ex = dbo.indexExists('CA_6M_POPUP', 'CA_6M_POPUP_PK');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM CA_6M_POPUP GROUP BY CA_6M_POPUP_PK
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. CA_6M_POPUP table has multiple records for CA_6M_POPUP_PK. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX CA_6M_POPUP_PK ON CA_6M_POPUP (CA_6M_POPUP_PK);
    END;


    --CM_APPROVALS
	set @ex = dbo.indexExists('CM_APPROVALS', 'CM_APPROVALS001');
	if @ex > 0
	begin
        DROP INDEX CM_APPROVALS001 ON CM_APPROVALS;
	end;
    SET @ex = dbo.indexExists('CM_APPROVALS', 'CM_APPROVALS001');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM CM_APPROVALS GROUP BY CM_TYPE, GROUP_ID, LOCATE_CODE, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. CM_APPROVALS table has multiple records for CM_TYPE, GROUP_ID, LOCATE_CODE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX CM_APPROVALS001 ON CM_APPROVALS ( CM_TYPE, GROUP_ID, LOCATE_CODE, BUSINESS_UNIT );
    END;


    --CM_TYPE_TASK_PLAN_TMPLT
	set @ex = dbo.indexExists('CM_TYPE_TASK_PLAN_TMPLT', 'CM_TYPE_TASK_PLAN_TMPLT001');
	if @ex > 0
	begin
        DROP INDEX CM_TYPE_TASK_PLAN_TMPLT001 ON CM_TYPE_TASK_PLAN_TMPLT;
	end;
    SET @ex = dbo.indexExists('CM_TYPE_TASK_PLAN_TMPLT', 'CM_TYPE_TASK_PLAN_TMPLT001');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM CM_TYPE_TASK_PLAN_TMPLT GROUP BY CM_TYPE, TEMPLATE_NAME, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. CM_TYPE_TASK_PLAN_TMPLT table has multiple records for CM_TYPE, TEMPLATE_NAME, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX CM_TYPE_TASK_PLAN_TMPLT001 ON CM_TYPE_TASK_PLAN_TMPLT ( CM_TYPE, TEMPLATE_NAME, BUSINESS_UNIT );
    END;


    --CM_TYPE_RPT_TYPE_REL
	set @ex = dbo.indexExists('CM_TYPE_RPT_TYPE_REL', 'CM_TYPE_RPT_TYPE_REL001');
	if @ex > 0
	begin
        DROP INDEX CM_TYPE_RPT_TYPE_REL001 ON CM_TYPE_RPT_TYPE_REL;
	end;
    SET @ex = dbo.indexExists('CM_TYPE_RPT_TYPE_REL', 'CM_TYPE_RPT_TYPE_REL001');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM CM_TYPE_RPT_TYPE_REL GROUP BY CM_TYPE, CM_RPT_TYPE, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. CM_TYPE_RPT_TYPE_REL table has multiple records for CM_TYPE, CM_RPT_TYPE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX CM_TYPE_RPT_TYPE_REL001 ON CM_TYPE_RPT_TYPE_REL ( CM_TYPE, CM_RPT_TYPE, BUSINESS_UNIT );
    END;

    
    --EXTERNAL_CLOCK_DATA
	set @ex = dbo.indexExists('EXTERNAL_CLOCK_DATA', 'EXTERNAL_CLOCK_DATA_PK');
	if @ex < 1
	begin
	    SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM EXTERNAL_CLOCK_DATA GROUP BY EXTERNAL_CLOCK_DATA_PK
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. EXTERNAL_CLOCK_DATA table has multiple records for EXTERNAL_CLOCK_DATA_PK. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX EXTERNAL_CLOCK_DATA_PK ON EXTERNAL_CLOCK_DATA (EXTERNAL_CLOCK_DATA_PK);
	end;


    --G_DM_VENDOR_REL_HIST
	set @ex = dbo.indexExists('G_DM_VENDOR_REL_HIST', 'G_DM_VENDOR_REL_HIST001');
	if @ex > 0
	begin
        DROP INDEX G_DM_VENDOR_REL_HIST001 ON G_DM_VENDOR_REL_HIST;
	end;
    SET @ex = dbo.indexExists('G_DM_VENDOR_REL_HIST', 'G_DM_VENDOR_REL_HIST001');
    IF @ex < 1
    BEGIN
        CREATE INDEX G_DM_VENDOR_REL_HIST001 ON G_DM_VENDOR_REL_HIST (SUPPLIER, SITE_CODE, BUSINESS_UNIT, G_DM_VENDOR_REL_PK, SUPPLIER_REVISION);
    END;


    --G_MANUFACTURING_CHANGE_RECORD
	set @ex = dbo.indexExists('G_MANUFACTURING_CHANGE_RECORD', 'G_MANUFACTURING_CHANGE_REC');
	if @ex > 0
	begin
        DROP INDEX G_MANUFACTURING_CHANGE_REC ON G_MANUFACTURING_CHANGE_RECORD;
	end;
    SET @ex = dbo.indexExists('G_MANUFACTURING_CHANGE_RECORD', 'G_MANUFACTURING_CHANGE_REC001');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM G_MANUFACTURING_CHANGE_RECORD GROUP BY PLAN_NUMBER, PLAN_REVISION, CHANGE_EVENT, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_MANUFACTURING_CHANGE_RECORD table has multiple records for PLAN_NUMBER, PLAN_REVISION, CHANGE_EVENT, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX G_MANUFACTURING_CHANGE_REC001 ON G_MANUFACTURING_CHANGE_RECORD (PLAN_NUMBER, PLAN_REVISION, CHANGE_EVENT, BUSINESS_UNIT);
    END;

    
    --G_OPERATION
	set @ex = dbo.indexExists('G_OPERATION', 'GOPERATION001');
	if @ex < 1
	begin
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM G_OPERATION GROUP BY OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION table has multiple records for OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX GOPERATION001 ON G_OPERATION (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);
	end;


    --G_OPERATION_HIST
	set @ex = dbo.indexExists('G_OPERATION_HIST', 'G_OPERATION_HIST001');
	if @ex < 1
	begin
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM G_OPERATION_HIST GROUP BY OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION_HIST table has multiple records for OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX G_OPERATION_HIST001 ON G_OPERATION_HIST (OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);
	end;


    --G_OPERATION_TO_SKILL
	set @ex = dbo.indexExists('G_OPERATION_TO_SKILL', 'G_OPERATION_TO_SKILL001');
	if @ex < 1
	begin
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM G_OPERATION_TO_SKILL GROUP BY OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, SKILL_LEVEL, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION_TO_SKILL table has multiple records for OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, SKILL_LEVEL, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX G_OPERATION_TO_SKILL001 ON G_OPERATION_TO_SKILL (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, SKILL_LEVEL, BUSINESS_UNIT);
	end;


    --G_OPERATION_TO_SN_DEFECT
	set @ex = dbo.indexExists('G_OPERATION_TO_SN_DEFECT', 'G_OPERATION_TO_SN_DEFECT001');
	if @ex < 1
	begin
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM G_OPERATION_TO_SN_DEFECT GROUP BY OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION_TO_SN_DEFECT table has multiple records for OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX G_OPERATION_TO_SN_DEFECT001 ON G_OPERATION_TO_SN_DEFECT (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT);
	end;


    --G_OPERATION_TO_SN_DEFECT
	set @ex = dbo.indexExists('G_OPERATION_TO_SN_DEFECT', 'G_OPERATION_TO_SN_DEFECT001');
	if @ex < 1
	begin
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM G_OPERATION_TO_SN_DEFECT GROUP BY OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_OPERATION_TO_SN_DEFECT table has multiple records for OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX G_OPERATION_TO_SN_DEFECT001 ON G_OPERATION_TO_SN_DEFECT (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT);
	end;


    --IP_SKIP_LOT
	set @ex = dbo.indexExists('IP_SKIP_LOT', 'IP_SKIP_LOT001');
	if @ex < 1
	begin
	    CREATE INDEX IP_SKIP_LOT001 ON IP_SKIP_LOT (PART_GROUP, BUSINESS_UNIT);
	end;

    set @ex = dbo.indexExists('IP_SKIP_LOT', 'IP_SKIP_LOT002');
	if @ex < 1
	begin
	    CREATE INDEX IP_SKIP_LOT002 ON IP_SKIP_LOT (PART_NUMBER, PART_REVISION, OPERATION_CODE, BUSINESS_UNIT);
	end;


	--IP_SKIP_LOT_AUDIT
	set @ex = dbo.indexExists('IP_SKIP_LOT_AUDIT', 'IP_SKIP_LOT_AUDIT1');
	if @ex < 1
	begin
	    CREATE INDEX IP_SKIP_LOT_AUDIT1 ON IP_SKIP_LOT_AUDIT (PART_GROUP, REVISION, BUSINESS_UNIT);
	end;

    set @ex = dbo.indexExists('IP_SKIP_LOT_AUDIT', 'IP_SKIP_LOT_AUDIT2');
	if @ex < 1
	begin
	    CREATE INDEX IP_SKIP_LOT_AUDIT2 ON IP_SKIP_LOT_AUDIT (PART_NUMBER, PART_REVISION, OPERATION_CODE, REVISION, BUSINESS_UNIT);
	end;


    --MATERIAL_EXPIR_SUP_OVERRIDE
    set @ex = dbo.indexExists('MATERIAL_EXPIR_SUP_OVERRIDE', 'MATERIAL_EXPIR_SUP_OVERRIDE_01');
	if @ex < 1
	begin
	    CREATE INDEX MATERIAL_EXPIR_SUP_OVERRIDE_01 ON MATERIAL_EXPIR_SUP_OVERRIDE (MOD_LINK_FROM, MOD_LINK_PK, BUSINESS_UNIT);
	end;


    --Q_SAVED_QUERY_AC_ID_REL
    set @ex = dbo.indexExists('Q_SAVED_QUERY_AC_ID_REL', 'Q_SAVED_QUERY_AC_ID_REL_PK');
	if @ex < 1
	begin
	    SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM Q_SAVED_QUERY_AC_ID_REL GROUP BY Q_SAVED_QUERY_AC_ID_REL_PK
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. Q_SAVED_QUERY_AC_ID_REL table has multiple records for Q_SAVED_QUERY_AC_ID_REL_PK. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX Q_SAVED_QUERY_AC_ID_REL_PK ON Q_SAVED_QUERY_AC_ID_REL (Q_SAVED_QUERY_AC_ID_REL_PK);
	end;


    --Q_SAVED_QUERY_SEC_GRP_REL
    set @ex = dbo.indexExists('Q_SAVED_QUERY_SEC_GRP_REL', 'Q_SAVED_QUERY_SEC_GRP_REL_PK');
	if @ex < 1
	begin
	    SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM Q_SAVED_QUERY_SEC_GRP_REL GROUP BY Q_SAVED_QUERY_SEC_GRP_REL_PK
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. Q_SAVED_QUERY_SEC_GRP_REL table has multiple records for Q_SAVED_QUERY_SEC_GRP_REL_PK. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX Q_SAVED_QUERY_SEC_GRP_REL_PK ON Q_SAVED_QUERY_SEC_GRP_REL (Q_SAVED_QUERY_SEC_GRP_REL_PK);
	end;


    --RI_CLAUSE_TO_CRIT_EXT
    set @ex = dbo.indexExists('RI_CLAUSE_TO_CRIT_EXT', 'RI_CLAUSE_TO_CRIT_EXT_PK');
	if @ex < 1
	begin
	    SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM RI_CLAUSE_TO_CRIT_EXT GROUP BY RI_CLAUSE_TO_CRIT_PK
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. RI_CLAUSE_TO_CRIT_EXT table has multiple records for RI_CLAUSE_TO_CRIT_PK. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX RI_CLAUSE_TO_CRIT_EXT_PK ON RI_CLAUSE_TO_CRIT_EXT (RI_CLAUSE_TO_CRIT_PK);
	end;


    --SR_P_CODES
	set @ex = dbo.indexExists('SR_P_CODES', 'SR_P_CODES002');
	if @ex > 0
	begin
        DROP INDEX SR_P_CODES002 ON SR_P_CODES;
	end;
    SET @ex = dbo.indexExists('SR_P_CODES', 'SR_P_CODES002');
    IF @ex < 1
    BEGIN
        CREATE INDEX SR_P_CODES002 ON SR_P_CODES (PROCESS_CODE, SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT);
    END;


    --SR_P_CODES_HIST
	set @ex = dbo.indexExists('SR_P_CODES_HIST', 'SR_P_CODES_HIST001');
	if @ex > 0
	begin
        DROP INDEX SR_P_CODES_HIST001 ON SR_P_CODES_HIST;
	end;
    SET @ex = dbo.indexExists('SR_P_CODES_HIST', 'SR_P_CODES_HIST001');
    IF @ex < 1
    BEGIN
        CREATE INDEX SR_P_CODES_HIST001 ON SR_P_CODES_HIST (SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT, SR_P_CODES_PK, SUPPLIER_REVISION);
    END;

    set @ex = dbo.indexExists('SR_P_CODES_HIST', 'SR_P_CODES_HIST002');
	if @ex > 0
	begin
        DROP INDEX SR_P_CODES_HIST002 ON SR_P_CODES_HIST;
	end;
    SET @ex = dbo.indexExists('SR_P_CODES_HIST', 'SR_P_CODES_HIST002');
    IF @ex < 1
    BEGIN
        CREATE INDEX SR_P_CODES_HIST002 ON SR_P_CODES_HIST (BUSINESS_UNIT, PROCESS_CODE, SUPPLIER_NUMBER, SITE_CODE);
    END;
    
	
    --STG_GT_CAL_RESULT
    SET @ex = dbo.indexExists('STG_GT_CAL_RESULT', 'STG_GT_CAL_RESULT_PK');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM STG_GT_CAL_RESULT GROUP BY STG_GT_CAL_RESULT_ID
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. STG_GT_CAL_RESULT table has multiple records for STG_GT_CAL_RESULT_ID. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX STG_GT_CAL_RESULT_PK ON STG_GT_CAL_RESULT (STG_GT_CAL_RESULT_ID);
    END;


    --STG_GT_CAL_STD_USED
    SET @ex = dbo.indexExists('STG_GT_CAL_STD_USED', 'STG_GT_CAL_STD_USED_PK');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM STG_GT_CAL_STD_USED GROUP BY STG_GT_CAL_STD_USED_ID
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. STG_GT_CAL_STD_USED table has multiple records for STG_GT_CAL_STD_USED_ID. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX STG_GT_CAL_STD_USED_PK ON STG_GT_CAL_STD_USED (STG_GT_CAL_STD_USED_ID);
    END;


    --STG_PERSONNEL_BUM_JOB
    SET @ex = dbo.indexExists('STG_PERSONNEL_BUM_JOB', 'STG_PERSONNEL_BUM_JOB_PK');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM STG_PERSONNEL_BUM_JOB GROUP BY PERSONNEL_BUM_JOB_ID
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. STG_PERSONNEL_BUM_JOB table has multiple records for PERSONNEL_BUM_JOB_ID. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX STG_PERSONNEL_BUM_JOB_PK ON STG_PERSONNEL_BUM_JOB (PERSONNEL_BUM_JOB_ID);
    END;


    --STG_WORK_CENTER
    set @ex = dbo.indexExists('STG_WORK_CENTER', 'STG_WORK_CENTER001');
	if @ex > 0
	begin
        DROP INDEX STG_WORK_CENTER001 ON STG_WORK_CENTER;
	end;
    SET @ex = dbo.indexExists('STG_WORK_CENTER', 'STG_WORK_CENTER001');
    IF @ex < 1
    BEGIN
        CREATE INDEX STG_WORK_CENTER001 ON STG_WORK_CENTER (BUSINESS_UNIT, TRANS_TYPE, R_STATUS);
    END;


    --TCM_INVENTORY
    set @ex = dbo.indexExists('TCM_INVENTORY', 'TCM_INVENTORY0001');
	if @ex > 0
	begin
        DROP INDEX TCM_INVENTORY0001 ON TCM_INVENTORY;
	end;
    SET @ex = dbo.indexExists('TCM_INVENTORY', 'TCM_INVENTORY0001');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM TCM_INVENTORY GROUP BY INVENTORY_ITEM_NUMBER, PART_NUMBER, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. TCM_INVENTORY table has multiple records for INVENTORY_ITEM_NUMBER, PART_NUMBER, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX TCM_INVENTORY0001 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, PART_NUMBER, BUSINESS_UNIT);
    END;

    --G_VENDOR_SUBTIERS_HIST
	set @ex = dbo.indexExists('G_VENDOR_SUBTIERS_HIST', 'G_VENDOR_SUBTIERS_HIST001');
	if @ex > 0
	begin
        DROP INDEX G_VENDOR_SUBTIERS_HIST001 ON G_VENDOR_SUBTIERS_HIST;
	end;
    SET @ex = dbo.indexExists('G_VENDOR_SUBTIERS_HIST', 'G_VENDOR_SUBTIERS_HIST001');
    IF @ex < 1
    BEGIN
        CREATE INDEX G_VENDOR_SUBTIERS_HIST001 ON G_VENDOR_SUBTIERS_HIST (G_VENDOR_SITES_PK, G_VENDOR_PK, SITE_SUPPLIER_REVISION);
    END;

    --Q_SAVED_QUERY_SEC_GRP_REL
	set @ex = dbo.indexExists('Q_SAVED_QUERY_SEC_GRP_REL', 'Q_SAVED_QUERY_SEC_GRP_REL001');
	if @ex > 0
	begin
        DROP INDEX Q_SAVED_QUERY_SEC_GRP_REL001 ON Q_SAVED_QUERY_SEC_GRP_REL;
	end;
    SET @ex = dbo.indexExists('Q_SAVED_QUERY_SEC_GRP_REL', 'Q_SAVED_QUERY_SEC_GRP_REL001');
    IF @ex < 1
    BEGIN
        SELECT @dupKey = COUNT(*)
		FROM (
		    SELECT COUNT(*) as counts FROM Q_SAVED_QUERY_SEC_GRP_REL GROUP BY Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK
		) AS record_counts
		WHERE record_counts.counts > 1;
		if @dupKey > 0
		begin
			THROW 50001, 'Cannot CREATE UNIQUE INDEX. Q_SAVED_QUERY_SEC_GRP_REL table has multiple records for Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
	    end;
		CREATE UNIQUE INDEX Q_SAVED_QUERY_SEC_GRP_REL001 ON Q_SAVED_QUERY_SEC_GRP_REL (Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK);
    END;


   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go