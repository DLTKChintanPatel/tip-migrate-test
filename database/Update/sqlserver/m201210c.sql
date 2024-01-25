/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 12/10/2020
   versions: 10.0.0.15
   issue: TWJ-1682
   desc: Updated column null property and length in different tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201210c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

        UPDATE G_INSP_SKILL_LEVEL SET SKILL_LEVEL = SUBSTRING(SKILL_LEVEL, 1, 10);
        
       set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL', 'GINSPSKILLLEVEL001');
       if @ex > 0
       begin
           DROP INDEX G_INSP_SKILL_LEVEL.GINSPSKILLLEVEL001;
       end;

       set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL', 'SKILL_LEVEL');
       if @ex > 0
       begin
           ALTER TABLE G_INSP_SKILL_LEVEL ALTER COLUMN SKILL_LEVEL NVARCHAR(10) NOT NULL;
       end;
      
       set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL', 'GINSPSKILLLEVEL001');
       if @ex < 1
       begin
           CREATE UNIQUE INDEX GINSPSKILLLEVEL001 ON G_INSP_SKILL_LEVEL (SKILL_LEVEL, BUSINESS_UNIT, REVISION);
       end;

       --

        UPDATE G_INSP_SKILL_LEVEL_AUDIT SET SKILL_LEVEL = SUBSTRING(SKILL_LEVEL, 1, 10);

       set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL_AUDIT', 'GINSPSKILLLEVEL_AUDIT01');
       if @ex > 0
       begin
           DROP INDEX G_INSP_SKILL_LEVEL_AUDIT.GINSPSKILLLEVEL_AUDIT01;
       end;

       set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL_AUDIT', 'GINSPSKILLLEVEL_AUDIT02');
       if @ex > 0
       begin
           DROP INDEX G_INSP_SKILL_LEVEL_AUDIT.GINSPSKILLLEVEL_AUDIT02;
       end;

       set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL', 'SKILL_LEVEL');
       if @ex > 0
       begin
           ALTER TABLE G_INSP_SKILL_LEVEL_AUDIT ALTER COLUMN SKILL_LEVEL NVARCHAR(10) NOT NULL;
       end;
		
      	set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL_AUDIT', 'GINSPSKILLLEVEL_AUDIT01');
       if @ex < 1
       begin
       	CREATE UNIQUE INDEX GINSPSKILLLEVEL_AUDIT01 ON G_INSP_SKILL_LEVEL_AUDIT (SKILL_LEVEL, BUSINESS_UNIT, REVISION);
       end;
      
      	set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL_AUDIT', 'GINSPSKILLLEVEL_AUDIT02');
       if @ex < 1
       begin
       	CREATE INDEX GINSPSKILLLEVEL_AUDIT02 ON G_INSP_SKILL_LEVEL_AUDIT (SKILL_LEVEL, BUSINESS_UNIT);
       end;

        --

        set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT_EXT', 'DM_VIEWER_ONLY');
        if @ex > 0
        begin
            ALTER TABLE AC_IDS_BUM_AUDIT_EXT ALTER COLUMN DM_VIEWER_ONLY NVARCHAR(1) NOT NULL;
        end;

        --

        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'PART_REVISION');
        if @ex > 0
        begin
            ALTER TABLE G_MANUFACTURING_PLAN ALTER COLUMN PART_REVISION NVARCHAR(20) NOT NULL;
        end;

        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'PART_REVISION');
        if @ex > 0
        begin
            ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ALTER COLUMN PART_REVISION NVARCHAR(20) NOT NULL;
        end;

        set @ex = dbo.columnExists('IP_SETUP', 'INCL_IP_SPEC_CRIT_IN_SFE');
        if @ex > 0
        begin
            ALTER TABLE IP_SETUP ALTER COLUMN INCL_IP_SPEC_CRIT_IN_SFE NVARCHAR(1) NULL;
        end;

        --

        set @ex = dbo.indexExists('RI_FIRST_RCPT_HIST', 'RI_FIRST_RCPT_HST1');
        if @ex > 0
        begin
            DROP INDEX RI_FIRST_RCPT_HIST.RI_FIRST_RCPT_HST1;
        end;

        set @ex = dbo.columnExists('RI_FIRST_RCPT_HIST', 'PART_REVISION');
        if @ex > 0
        begin
            ALTER TABLE RI_FIRST_RCPT_HIST ALTER COLUMN PART_REVISION NVARCHAR(20) NOT NULL;
        end;
	
       	set @ex = dbo.indexExists('RI_FIRST_RCPT_HIST', 'RI_FIRST_RCPT_HST1');
        if @ex < 1
        begin
            CREATE UNIQUE INDEX RI_FIRST_RCPT_HST1 ON RI_FIRST_RCPT_HIST (PART_NUMBER, PART_REVISION, SUPPLIER, SITE_CODE, MANUFACTURER, BUSINESS_UNIT, REVISION);
        end;

        -- 

        set @ex = dbo.indexExists('RI_MASTER', 'RI_MASTER001');
        if @ex > 0
        begin
            DROP INDEX RI_MASTER.RI_MASTER001;
        end;

        set @ex = dbo.columnExists('RI_MASTER', 'PART_REVISION');
        if @ex > 0
        begin
            ALTER TABLE RI_MASTER ALTER COLUMN PART_REVISION NVARCHAR(20) NOT NULL;
        end;

        set @ex = dbo.indexExists('RI_MASTER', 'RI_MASTER001');
        if @ex < 1
        begin
            CREATE UNIQUE INDEX RI_MASTER001 ON RI_MASTER (PART_NUMBER, PART_REVISION, SUPPLIER, SITE_CODE, MANUFACTURER, PART_FAMILY, BUSINESS_UNIT);
        end;

        --

        set @ex = dbo.indexExists('RI_SKIP_LOT_HIST', 'RI_SKIP_LOT_HIST1');
        if @ex > 0
        begin
            DROP INDEX RI_SKIP_LOT_HIST.RI_SKIP_LOT_HIST1;
        end;

        set @ex = dbo.columnExists('RI_SKIP_LOT_HIST', 'PART_REVISION');
        if @ex > 0
        begin
            ALTER TABLE RI_SKIP_LOT_HIST ALTER COLUMN PART_REVISION NVARCHAR(20) NOT NULL;
        end;

       	set @ex = dbo.indexExists('RI_SKIP_LOT_HIST', 'RI_SKIP_LOT_HIST1');
        if @ex < 1
        begin
            CREATE UNIQUE INDEX RI_SKIP_LOT_HIST1 ON RI_SKIP_LOT_HIST (PART_NUMBER, PART_REVISION, SUPPLIER, SITE_CODE, MANUFACTURER, BUSINESS_UNIT, REVISION);
        end;

        --

        set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER001');
        if @ex > 0
        begin
            DROP INDEX SN_BOM_UPPER.SN_BOM_UPPER001;
        end;

        set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER002');
        if @ex > 0
        begin
            DROP INDEX SN_BOM_UPPER.SN_BOM_UPPER002;
        end;

        set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER003');
        if @ex > 0
        begin
            DROP INDEX SN_BOM_UPPER.SN_BOM_UPPER003;
        end;

        set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER007');
        if @ex > 0
        begin
            DROP INDEX SN_BOM_UPPER.SN_BOM_UPPER007;
        end;

        set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER008');
        if @ex > 0
        begin
            DROP INDEX SN_BOM_UPPER.SN_BOM_UPPER008;
        end;

        set @ex = dbo.columnExists('SN_BOM_UPPER', 'UL_PART_REV');
        if @ex > 0
        begin
            ALTER TABLE SN_BOM_UPPER ALTER COLUMN UL_PART_REV NVARCHAR(20) NOT NULL;
        end;
		
       	set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER001');
        if @ex < 1
        begin
            CREATE UNIQUE INDEX SN_BOM_UPPER001 ON SN_BOM_UPPER (ULSN, UL_REV, WORK_ORDER, UL_PART_NUMBER, UL_PART_REV, BUSINESS_UNIT);
        end;
       
       	set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER002');
        if @ex < 1
        begin
            CREATE INDEX SN_BOM_UPPER002 ON SN_BOM_UPPER (WORK_ORDER, UL_PART_NUMBER, UL_PART_REV, BUSINESS_UNIT);
        end;
       
       	set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER003');
        if @ex < 1
        begin
            CREATE INDEX SN_BOM_UPPER003 ON SN_BOM_UPPER (UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, BUSINESS_UNIT);
        end;
        
        set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER003');
        if @ex < 1
        begin
            CREATE INDEX SN_BOM_UPPER007 ON SN_BOM_UPPER (BUSINESS_UNIT, UL_PART_NUMBER, R_STATUS, WORK_ORDER, UL_PART_REV);
        end;

        set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER003');
        if @ex < 1
        begin
            CREATE INDEX SN_BOM_UPPER008 ON SN_BOM_UPPER (BUSINESS_UNIT, UL_PART_NUMBER, UL_PART_REV);
        end;
        
        --

        set @ex = dbo.columnExists('SN_SETUP', 'SUBST_PART_REV');
        if @ex > 0
        begin
            ALTER TABLE SN_SETUP ALTER COLUMN SUBST_PART_REV NVARCHAR(20) NOT NULL;
        end;

        set @ex = dbo.columnExists('SN_SETUP', 'SUBST_PART_REV_SPEC_INST');
        if @ex > 0
        begin
            ALTER TABLE SN_SETUP ALTER COLUMN SUBST_PART_REV_SPEC_INST NVARCHAR(20) NOT NULL;
        end;

        -- 

        set @ex = dbo.indexExists('SN_SPEC_INSTRUCTIONS', 'SN_SPEC_INSTRUCTIONS003');
        if @ex > 0
        begin
            DROP INDEX SN_SPEC_INSTRUCTIONS.SN_SPEC_INSTRUCTIONS003;
        end;
        
        set @ex = dbo.indexExists('SN_SPEC_INSTRUCTIONS', 'SN_SPEC_INSTRUCTIONS012');
        if @ex > 0
        begin
            DROP INDEX SN_SPEC_INSTRUCTIONS.SN_SPEC_INSTRUCTIONS012;
        end;
        
        set @ex = dbo.columnExists('SN_SPEC_INSTRUCTIONS', 'PART_REVISION');
        if @ex > 0
        begin
            ALTER TABLE SN_SPEC_INSTRUCTIONS ALTER COLUMN PART_REVISION NVARCHAR(20) NOT NULL;
        end;
       
       	set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_SPEC_INSTRUCTIONS003');
        if @ex < 1
        begin
            CREATE INDEX SN_SPEC_INSTRUCTIONS003 ON SN_SPEC_INSTRUCTIONS (PART_NUMBER, PART_REVISION, OPERATION_CODE, WORK_ORDER, BUSINESS_UNIT);
        end;
        
       	set @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_SPEC_INSTRUCTIONS012');
        if @ex < 1
        begin
            CREATE INDEX SN_SPEC_INSTRUCTIONS012 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, OPERATION_CODE, PART_NUMBER, PART_REVISION, R_STATUS, WORK_ORDER);
        end;
        
        --

        set @ex = dbo.columnExists('STG_PERSONNEL', 'HOST_MRP_TYPE');
        if @ex > 0
        begin
            ALTER TABLE STG_PERSONNEL ALTER COLUMN HOST_MRP_TYPE NVARCHAR(20) NOT NULL;
        end;

        set @ex = dbo.columnExists('STG_REPAIR_ORDER', 'HOST_MRP_TYPE');
        if @ex > 0
        begin
            ALTER TABLE STG_REPAIR_ORDER ALTER COLUMN HOST_MRP_TYPE NVARCHAR(20) NOT NULL;
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go