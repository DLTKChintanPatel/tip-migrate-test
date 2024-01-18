/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/18/2024
   versions: 10.18
   issue: 2059249
   desc: script to modify default value and drop column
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


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240118b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	--DM_TYPE_EXT
	set @cnt = dbo.columnExists('DM_TYPE_EXT', 'REQUIRE_COMPLETE_CM');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault DM_TYPE_EXT, REQUIRE_COMPLETE_CM;
		ALTER TABLE DM_TYPE_EXT ADD DEFAULT 'F' FOR REQUIRE_COMPLETE_CM;
    end;


	--DM_TYPE_EXT_HIST
	set @cnt = dbo.columnExists('DM_TYPE_EXT_HIST', 'REQUIRE_COMPLETE_CM');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault DM_TYPE_EXT_HIST, REQUIRE_COMPLETE_CM;
		ALTER TABLE DM_TYPE_EXT_HIST ADD DEFAULT 'F' FOR REQUIRE_COMPLETE_CM;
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


	--G_SETUP
	set @cnt = dbo.columnExists('G_SETUP', 'NON_PROD_MEGA_COLOR');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault G_SETUP, NON_PROD_MEGA_COLOR;
		ALTER TABLE G_SETUP ADD DEFAULT '#364150' FOR NON_PROD_MEGA_COLOR;
    end;


	--GT_TYPE
	set @cnt = dbo.columnExists('GT_TYPE', 'REQUIRE_TOOL_CLASS');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault GT_TYPE, REQUIRE_TOOL_CLASS;
		ALTER TABLE GT_TYPE ADD DEFAULT 'F' FOR REQUIRE_TOOL_CLASS;
    end;


	--GT_TYPE_HIST
	set @cnt = dbo.columnExists('GT_TYPE_HIST', 'REQUIRE_TOOL_CLASS');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault GT_TYPE_HIST, REQUIRE_TOOL_CLASS;
		ALTER TABLE GT_TYPE_HIST ADD DEFAULT 'F' FOR REQUIRE_TOOL_CLASS;
    end;


	--RI_PWADMIN
	set @cnt = dbo.columnExists('RI_PWADMIN', 'ALW_APPROVE_INSP');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault RI_PWADMIN, ALW_APPROVE_INSP;
		ALTER TABLE RI_PWADMIN ADD DEFAULT 'F' FOR ALW_APPROVE_INSP;
    end;


	--RI_SETUP
	set @cnt = dbo.columnExists('RI_SETUP', 'LOCATION_ACCEPT_VALIDATE');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault RI_SETUP, LOCATION_ACCEPT_VALIDATE;
		ALTER TABLE RI_SETUP ADD DEFAULT 'O' FOR LOCATION_ACCEPT_VALIDATE;
    end;

	
	--RSK_PWADMIN
	set @cnt = dbo.columnExists('RSK_PWADMIN', 'ALW_OVERRIDE_CA_REQ');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault RSK_PWADMIN, ALW_OVERRIDE_CA_REQ;
		ALTER TABLE RSK_PWADMIN ADD DEFAULT 'T' FOR ALW_OVERRIDE_CA_REQ;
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

	
	--SPC_WECO_SETUP
	set @cnt = dbo.columnExists('SPC_WECO_SETUP', 'WECO_9_SUCC_IN_ZONE_C');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault SPC_WECO_SETUP, WECO_9_SUCC_IN_ZONE_C;
		ALTER TABLE SPC_WECO_SETUP ADD DEFAULT 'F' FOR WECO_9_SUCC_IN_ZONE_C;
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

	
	--STG_RECEIVER_DATES
	set @cnt = dbo.columnExists('STG_RECEIVER_DATES', 'SHIPMENT_NUM');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault STG_RECEIVER_DATES, SHIPMENT_NUM;
		ALTER TABLE STG_RECEIVER_DATES ADD DEFAULT 1 FOR SHIPMENT_NUM;
    end;


	set @cnt = dbo.columnExists('G_DEPARTMENTS', 'HOST_MRP_TYPE');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault G_DEPARTMENTS, HOST_MRP_TYPE;
		ALTER TABLE G_DEPARTMENTS ADD DEFAULT NULL FOR HOST_MRP_TYPE;
    end;


	--SN_SETUP
	set @cnt = dbo.columnExists('SN_SETUP', 'ALW_OVERCONSUM_WOPL_UPD_CONFIG');
	if @cnt > 0
	begin
		execute tipsp_RemoveDefault SN_SETUP, ALW_OVERCONSUM_WOPL_UPD_CONFIG;
		ALTER TABLE SN_SETUP DROP COLUMN ALW_OVERCONSUM_WOPL_UPD_CONFIG;
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


if object_id('tipsp_RemoveDefault', 'P') is not null drop procedure tipsp_RemoveDefault;
go