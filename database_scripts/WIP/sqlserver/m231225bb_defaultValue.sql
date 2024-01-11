/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 
   versions: 
   issue: 
   desc: 
*/

if object_id('tipsp_RemoveDefault', 'P') is not null drop procedure tipsp_RemoveDefault;
go

create procedure tipsp_RemoveDefault
	@TableName nvarchar(50),
	@ColumnName nvarchar(50)
as
	set NOCOUNT on;
	declare @Command nvarchar(1000);

	select @Command = 'alter table ' + @TableName + ' drop constraint ' + d.name + '; '
	from sys.tables t
		join sys.default_constraints d
		on d.parent_object_id = t.object_id
		join sys.columns c
		on c.object_id = t.object_id
			and c.column_id = d.parent_column_id
	where t.name = @TableName
	and c.name = @ColumnName;

	exec sp_executesql @Command;
	WAITFOR DELAY '00:00:01';

go


DECLARE @filename varchar(15)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm-mis-dfl-val-1'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

    --AM_TYPE_EXT
	set @cnt = dbo.columnExists('AM_TYPE_EXT', 'NOTI_TEMPLT_WARN_USER');
	if @cnt > 0
	begin
	  execute tipsp_RemoveDefault AM_TYPE_EXT, NOTI_TEMPLT_WARN_USER;
	  ALTER TABLE AM_TYPE_EXT ADD DEFAULT 'DEFAULT AM NOTIFICATION TEMPLATE' FOR NOTI_TEMPLT_WARN_USER;
	end;

    set @cnt = dbo.columnExists('AM_TYPE_EXT', 'NOTI_TEMPLT_ASSIGNED');
	if @cnt > 0
	begin
	  execute tipsp_RemoveDefault AM_TYPE_EXT, NOTI_TEMPLT_ASSIGNED;
	  ALTER TABLE AM_TYPE_EXT ADD DEFAULT 'DEFAULT AM NOTIFICATION TEMPLATE' FOR NOTI_TEMPLT_ASSIGNED;
	end;

    set @cnt = dbo.columnExists('AM_TYPE_EXT', 'NOTI_TEMPLT_TO_BE_AUDITED');
	if @cnt > 0
	begin
	  execute tipsp_RemoveDefault AM_TYPE_EXT, NOTI_TEMPLT_TO_BE_AUDITED;
	  ALTER TABLE AM_TYPE_EXT ADD DEFAULT 'DEFAULT AM NOTIFICATION TEMPLATE' FOR NOTI_TEMPLT_TO_BE_AUDITED;
	end;

	set @cnt = dbo.columnExists('AM_TYPE_EXT', 'NOTI_TEMPLT_ESCALATION');
    if @cnt > 0
	begin
	   execute tipsp_RemoveDefault AM_TYPE_EXT, NOTI_TEMPLT_ESCALATION;
	   ALTER TABLE AM_TYPE_EXT ADD DEFAULT 'DEFAULT AM NOTIFICATION TEMPLATE' FOR NOTI_TEMPLT_ESCALATION;
    end;

	set @cnt = dbo.columnExists('AM_TYPE_EXT', 'USE_AM_TYPE_PASS_FAIL_CODE_REL');
    if @cnt > 0
	begin
 	    execute tipsp_RemoveDefault AM_TYPE_EXT, USE_AM_TYPE_PASS_FAIL_CODE_REL;
        ALTER TABLE AM_TYPE_EXT ADD DEFAULT 'F' FOR USE_AM_TYPE_PASS_FAIL_CODE_REL;
    end;


    -- STG_ALT_ITEM
	set @cnt = dbo.columnExists('STG_ALT_ITEM', 'R_STATUS');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_ALT_ITEM, R_STATUS;
		ALTER TABLE STG_ALT_ITEM ADD DEFAULT 'A' FOR R_STATUS;
    end;

	set @cnt = dbo.columnExists('STG_ALT_ITEM', 'TRANS_TYPE');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_ALT_ITEM, TRANS_TYPE;
		ALTER TABLE STG_ALT_ITEM ADD DEFAULT 'A' FOR TRANS_TYPE;
    end;

	set @cnt = dbo.columnExists('STG_ALT_ITEM', 'PREFERRED_PART');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_ALT_ITEM, PREFERRED_PART;
		ALTER TABLE STG_ALT_ITEM ADD DEFAULT 'T' FOR PREFERRED_PART;
    end;

	set @cnt = dbo.columnExists('STG_ALT_ITEM', 'HOST_MRP_TYPE');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_ALT_ITEM, HOST_MRP_TYPE;
		ALTER TABLE STG_ALT_ITEM ADD DEFAULT 'TIPQA' FOR HOST_MRP_TYPE;
    end;




    -- STG_PO_LINE_ITEM
	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'RELEASE_NUM');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_PO_LINE_ITEM, RELEASE_NUM;
		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT 0 FOR RELEASE_NUM;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'SHIPMENT_NUM');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_PO_LINE_ITEM, SHIPMENT_NUM;
		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT 1 FOR SHIPMENT_NUM;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'PO_LINE_STATUS');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_PO_LINE_ITEM, PO_LINE_STATUS;
		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT 'O' FOR PO_LINE_STATUS;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'PURCHASE_TYPE');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_PO_LINE_ITEM, PURCHASE_TYPE;
		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT 'O' FOR PURCHASE_TYPE;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'R_STATUS');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_PO_LINE_ITEM, R_STATUS;
		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT 'A' FOR R_STATUS;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'TRANS_TYPE');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_PO_LINE_ITEM, TRANS_TYPE;
		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT 'A' FOR TRANS_TYPE;
    end;

	set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'HOST_MRP_TYPE');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_PO_LINE_ITEM, HOST_MRP_TYPE;
		ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT 'TIPQA' FOR HOST_MRP_TYPE;
    end;



    --RI_PWADMIN
	set @cnt = dbo.columnExists('RI_PWADMIN', 'ALW_APPROVE_INSP');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault RI_PWADMIN, ALW_APPROVE_INSP;
		ALTER TABLE RI_PWADMIN ADD DEFAULT 'F' FOR ALW_APPROVE_INSP;
    end;

	
	--RSK_PWADMIN
	set @cnt = dbo.columnExists('RSK_PWADMIN', 'ALW_OVERRIDE_CA_REQ');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault RSK_PWADMIN, ALW_OVERRIDE_CA_REQ;
		ALTER TABLE RSK_PWADMIN ADD DEFAULT 'T' FOR ALW_OVERRIDE_CA_REQ;
    end;

	
	--SPC_WECO_SETUP
	set @cnt = dbo.columnExists('SPC_WECO_SETUP', 'WECO_9_SUCC_IN_ZONE_C');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault SPC_WECO_SETUP, WECO_9_SUCC_IN_ZONE_C;
		ALTER TABLE SPC_WECO_SETUP ADD DEFAULT 'F' FOR WECO_9_SUCC_IN_ZONE_C;
    end;


	--G_DASHBOARD_CONFIG_WEB
	set @cnt = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'IS_DEFINED');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault G_DASHBOARD_CONFIG_WEB, IS_DEFINED;
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD DEFAULT 'T' FOR IS_DEFINED;
    end;


	--G_PLANNING_APPROVAL_TYPE
	set @cnt = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'REQUIRE_COMPLETE_CM');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault G_PLANNING_APPROVAL_TYPE, REQUIRE_COMPLETE_CM;
		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD DEFAULT 'F' FOR REQUIRE_COMPLETE_CM;
    end;


	--TCM_INVENTORY
	set @cnt = dbo.columnExists('TCM_INVENTORY', 'MSL_LEVEL');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault TCM_INVENTORY, MSL_LEVEL;
		ALTER TABLE TCM_INVENTORY ADD DEFAULT '1' FOR MSL_LEVEL;
    end;

	--TCM_INVENTORY_HIST
	set @cnt = dbo.columnExists('TCM_INVENTORY_HIST', 'MSL_LEVEL');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault TCM_INVENTORY_HIST, MSL_LEVEL;
		ALTER TABLE TCM_INVENTORY_HIST ADD DEFAULT '1' FOR MSL_LEVEL;
    end;


	--G_SETUP
	set @cnt = dbo.columnExists('G_SETUP', 'NON_PROD_MEGA_COLOR');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault G_SETUP, NON_PROD_MEGA_COLOR;
		ALTER TABLE G_SETUP ADD DEFAULT '#364150' FOR NON_PROD_MEGA_COLOR;
    end;

	--DM_TYPE_EXT
	set @cnt = dbo.columnExists('DM_TYPE_EXT', 'REQUIRE_COMPLETE_CM');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault DM_TYPE_EXT, REQUIRE_COMPLETE_CM;
		ALTER TABLE DM_TYPE_EXT ADD DEFAULT 'F' FOR REQUIRE_COMPLETE_CM;
    end;

	--SN_SPEC_INSTRUCTIONS_EXT
	set @cnt = dbo.columnExists('SN_SPEC_INSTRUCTIONS_EXT', 'PLAN_NUMBER');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault SN_SPEC_INSTRUCTIONS_EXT, PLAN_NUMBER;
		ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD DEFAULT 0 FOR PLAN_NUMBER;
    end;

	set @cnt = dbo.columnExists('SN_SPEC_INSTRUCTIONS_EXT', 'PLAN_REVISION');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault SN_SPEC_INSTRUCTIONS_EXT, PLAN_REVISION;
		ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD DEFAULT 0 FOR PLAN_REVISION;
    end;

	set @cnt = dbo.columnExists('SN_SPEC_INSTRUCTIONS_EXT', 'RECORD_CHANGED');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault SN_SPEC_INSTRUCTIONS_EXT, RECORD_CHANGED;
		ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD DEFAULT 'F' FOR RECORD_CHANGED;
    end;

	
    

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
