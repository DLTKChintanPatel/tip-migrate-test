/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/12/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Change default value of the columns REQUIRE_COMPLETE_CM, NON_PROD_MEGA_COLOR in the DM_TYPE_EXT_HIST, G_SETUP tables.
*/

DECLARE @filename varchar(15)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm-mis-dfl-val-1'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
	

	--AM_TYPE_EXT
	set @cnt = dbo.columnExists('AM_TYPE_EXT', 'NOTI_TEMPLT_WARN_USER');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('AM_TYPE_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'NOTI_TEMPLT_WARN_USER'
								AND object_id = OBJECT_ID(N'AM_TYPE_EXT'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE AM_TYPE_EXT DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE AM_TYPE_EXT ADD DEFAULT ('DEFAULT AM NOTIFICATION TEMPLATE') FOR NOTI_TEMPLT_WARN_USER;
    end;

	set @cnt = dbo.columnExists('AM_TYPE_EXT', 'NOTI_TEMPLT_ASSIGNED');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('AM_TYPE_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'NOTI_TEMPLT_ASSIGNED'
								AND object_id = OBJECT_ID(N'AM_TYPE_EXT'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE AM_TYPE_EXT DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE AM_TYPE_EXT ADD DEFAULT ('DEFAULT AM NOTIFICATION TEMPLATE') FOR NOTI_TEMPLT_ASSIGNED;
    end;

	set @cnt = dbo.columnExists('AM_TYPE_EXT', 'NOTI_TEMPLT_TO_BE_AUDITED');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('AM_TYPE_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'NOTI_TEMPLT_TO_BE_AUDITED'
								AND object_id = OBJECT_ID(N'AM_TYPE_EXT'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE AM_TYPE_EXT DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE AM_TYPE_EXT ADD DEFAULT ('DEFAULT AM NOTIFICATION TEMPLATE') FOR NOTI_TEMPLT_TO_BE_AUDITED;
    end;

	set @cnt = dbo.columnExists('AM_TYPE_EXT', 'NOTI_TEMPLT_ESCALATION');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('AM_TYPE_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'NOTI_TEMPLT_ESCALATION'
								AND object_id = OBJECT_ID(N'AM_TYPE_EXT'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE AM_TYPE_EXT DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE AM_TYPE_EXT ADD DEFAULT ('DEFAULT AM NOTIFICATION TEMPLATE') FOR NOTI_TEMPLT_ESCALATION;
    end;

	set @cnt = dbo.columnExists('AM_TYPE_EXT', 'USE_AM_TYPE_PASS_FAIL_CODE_REL');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('AM_TYPE_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'USE_AM_TYPE_PASS_FAIL_CODE_REL'
								AND object_id = OBJECT_ID(N'AM_TYPE_EXT'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE AM_TYPE_EXT DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE AM_TYPE_EXT ADD DEFAULT ('F') FOR USE_AM_TYPE_PASS_FAIL_CODE_REL;
    end;
	
	
	-- STG_ALT_ITEM

	set @cnt = dbo.columnExists('STG_ALT_ITEM', 'R_STATUS');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_ALT_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'R_STATUS'
								AND object_id = OBJECT_ID(N'STG_ALT_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_ALT_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_ALT_ITEM ADD DEFAULT ('A') FOR R_STATUS;
    end;

	set @cnt = dbo.columnExists('STG_ALT_ITEM', 'TRANS_TYPE');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_ALT_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'TRANS_TYPE'
								AND object_id = OBJECT_ID(N'STG_ALT_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_ALT_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_ALT_ITEM ADD DEFAULT ('A') FOR TRANS_TYPE;
    end;

	set @cnt = dbo.columnExists('STG_ALT_ITEM', 'PREFERRED_PART');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_ALT_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'PREFERRED_PART'
								AND object_id = OBJECT_ID(N'STG_ALT_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_ALT_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_ALT_ITEM ADD DEFAULT ('T') FOR PREFERRED_PART;
    end;

	set @cnt = dbo.columnExists('STG_ALT_ITEM', 'HOST_MRP_TYPE');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_ALT_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'HOST_MRP_TYPE'
								AND object_id = OBJECT_ID(N'STG_ALT_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_ALT_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_ALT_ITEM ADD DEFAULT ('TIPQA') FOR HOST_MRP_TYPE;
    end;


	-- STG_PO_LINE_ITEM

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'RELEASE_NUM');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_PO_LINE_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'RELEASE_NUM'
								AND object_id = OBJECT_ID(N'STG_PO_LINE_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_PO_LINE_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT (0) FOR RELEASE_NUM;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'SHIPMENT_NUM');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_PO_LINE_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'SHIPMENT_NUM'
								AND object_id = OBJECT_ID(N'STG_PO_LINE_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_PO_LINE_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT (1) FOR SHIPMENT_NUM;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'PO_LINE_STATUS');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_PO_LINE_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'PO_LINE_STATUS'
								AND object_id = OBJECT_ID(N'STG_PO_LINE_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_PO_LINE_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT ('O') FOR PO_LINE_STATUS;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'PURCHASE_TYPE');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_PO_LINE_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'PURCHASE_TYPE'
								AND object_id = OBJECT_ID(N'STG_PO_LINE_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_PO_LINE_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT ('O') FOR PURCHASE_TYPE;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'R_STATUS');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_PO_LINE_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'R_STATUS'
								AND object_id = OBJECT_ID(N'STG_PO_LINE_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_PO_LINE_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT ('A') FOR R_STATUS;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'TRANS_TYPE');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_PO_LINE_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'TRANS_TYPE'
								AND object_id = OBJECT_ID(N'STG_PO_LINE_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_PO_LINE_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT ('A') FOR TRANS_TYPE;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'HOST_MRP_TYPE');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('STG_PO_LINE_ITEM')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'HOST_MRP_TYPE'
								AND object_id = OBJECT_ID(N'STG_PO_LINE_ITEM'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE STG_PO_LINE_ITEM DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT ('TIPQA') FOR HOST_MRP_TYPE;
    end;


	--RI_PWADMIN
	set @cnt = dbo.columnExists('RI_PWADMIN', 'ALW_APPROVE_INSP');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('RI_PWADMIN')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'ALW_APPROVE_INSP'
								AND object_id = OBJECT_ID(N'RI_PWADMIN'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE RI_PWADMIN DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE RI_PWADMIN ADD  DEFAULT ('F') FOR ALW_APPROVE_INSP;
    end;

	
	--RSK_PWADMIN
	set @cnt = dbo.columnExists('RSK_PWADMIN', 'ALW_OVERRIDE_CA_REQ');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('RSK_PWADMIN')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'ALW_OVERRIDE_CA_REQ'
								AND object_id = OBJECT_ID(N'RSK_PWADMIN'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE RSK_PWADMIN DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE RSK_PWADMIN ADD  DEFAULT ('T') FOR ALW_OVERRIDE_CA_REQ;
    end;

	
	--SPC_WECO_SETUP
	set @cnt = dbo.columnExists('SPC_WECO_SETUP', 'WECO_9_SUCC_IN_ZONE_C');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('SPC_WECO_SETUP')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'WECO_9_SUCC_IN_ZONE_C'
								AND object_id = OBJECT_ID(N'SPC_WECO_SETUP'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE SPC_WECO_SETUP DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE SPC_WECO_SETUP ADD  DEFAULT ('F') FOR WECO_9_SUCC_IN_ZONE_C;
    end;


	--G_DASHBOARD_CONFIG_WEB
	set @cnt = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'IS_DEFINED');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('G_DASHBOARD_CONFIG_WEB')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'IS_DEFINED'
								AND object_id = OBJECT_ID(N'G_DASHBOARD_CONFIG_WEB'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE G_DASHBOARD_CONFIG_WEB DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD DEFAULT ('T') FOR IS_DEFINED;
    end;



	--G_PLANNING_APPROVAL_TYPE
	set @cnt = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'REQUIRE_COMPLETE_CM');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('G_PLANNING_APPROVAL_TYPE')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'REQUIRE_COMPLETE_CM'
								AND object_id = OBJECT_ID(N'G_PLANNING_APPROVAL_TYPE'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE G_PLANNING_APPROVAL_TYPE DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD DEFAULT ('F') FOR REQUIRE_COMPLETE_CM;
    end;

	--TCM_INVENTORY
	set @cnt = dbo.columnExists('TCM_INVENTORY', 'MSL_LEVEL');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('TCM_INVENTORY')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'MSL_LEVEL'
								AND object_id = OBJECT_ID(N'TCM_INVENTORY'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE TCM_INVENTORY DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE TCM_INVENTORY ADD  DEFAULT ('1') FOR MSL_LEVEL;
    end;

	--TCM_INVENTORY_HIST
	set @cnt = dbo.columnExists('TCM_INVENTORY_HIST', 'MSL_LEVEL');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('TCM_INVENTORY_HIST')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'MSL_LEVEL'
								AND object_id = OBJECT_ID(N'TCM_INVENTORY_HIST'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE TCM_INVENTORY_HIST DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE TCM_INVENTORY_HIST ADD  DEFAULT ('1') FOR MSL_LEVEL;
    end;
	


	--G_SETUP
	set @cnt = dbo.columnExists('G_SETUP', 'NON_PROD_MEGA_COLOR');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('G_SETUP')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'NON_PROD_MEGA_COLOR'
								AND object_id = OBJECT_ID(N'G_SETUP'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE G_SETUP DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE G_SETUP ADD DEFAULT ('#364150') FOR NON_PROD_MEGA_COLOR;
    end;

	--DM_TYPE_EXT
	-- set @cnt = dbo.columnExists('DM_TYPE_EXT', 'REQUIRE_COMPLETE_CM');
    -- if @cnt > 0
	-- begin
	--    SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
	-- 	WHERE PARENT_OBJECT_ID = OBJECT_ID('DM_TYPE_EXT')
	-- 	AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
	-- 							WHERE NAME = N'REQUIRE_COMPLETE_CM'
	-- 							AND object_id = OBJECT_ID(N'DM_TYPE_EXT'));

	-- 	IF @ConstraintName IS NOT NULL
	-- 		EXEC('ALTER TABLE DM_TYPE_EXT DROP CONSTRAINT ' + @ConstraintName);

	-- 	ALTER TABLE DM_TYPE_EXT ADD DEFAULT ('F') FOR REQUIRE_COMPLETE_CM;
    -- end;

	--SN_SPEC_INSTRUCTIONS_EXT
	set @cnt = dbo.columnExists('SN_SPEC_INSTRUCTIONS_EXT', 'PLAN_NUMBER');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('SN_SPEC_INSTRUCTIONS_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'PLAN_NUMBER'
								AND object_id = OBJECT_ID(N'SN_SPEC_INSTRUCTIONS_EXT'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD DEFAULT (0) FOR PLAN_NUMBER;
    end;

	set @cnt = dbo.columnExists('SN_SPEC_INSTRUCTIONS_EXT', 'PLAN_REVISION');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('SN_SPEC_INSTRUCTIONS_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'PLAN_REVISION'
								AND object_id = OBJECT_ID(N'SN_SPEC_INSTRUCTIONS_EXT'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD DEFAULT (0) FOR PLAN_REVISION;
    end;

	set @cnt = dbo.columnExists('SN_SPEC_INSTRUCTIONS_EXT', 'RECORD_CHANGED');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('SN_SPEC_INSTRUCTIONS_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'RECORD_CHANGED'
								AND object_id = OBJECT_ID(N'SN_SPEC_INSTRUCTIONS_EXT'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD DEFAULT ('F') FOR RECORD_CHANGED;
    end;


	--G_DEPARTMENTS: TODO:
	-- set @cnt = dbo.columnExists('G_DEPARTMENTS', 'HOST_MRP_TYPE');
    -- if @cnt > 0
	-- begin
	--    SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
	-- 	WHERE PARENT_OBJECT_ID = OBJECT_ID('G_DEPARTMENTS')
	-- 	AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
	-- 							WHERE NAME = N'HOST_MRP_TYPE'
	-- 							AND object_id = OBJECT_ID(N'G_DEPARTMENTS'));

	-- 	IF @ConstraintName IS NOT NULL
	-- 		EXEC('ALTER TABLE G_DEPARTMENTS DROP CONSTRAINT ' + @ConstraintName);

	-- 	ALTER TABLE G_DEPARTMENTS ADD DEFAULT (NULL) FOR HOST_MRP_TYPE;
    -- end;


	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
