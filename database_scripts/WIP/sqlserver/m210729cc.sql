/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/29/2021
   versions: 10.0.0.16
      issue: TWJ-3411
       desc: Droping Unnecessary Columns from G_WORK_ORDER_OPERATION_STEPS  and STG_WORK_ORDER 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210729cc'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'OPERATION_DESC');
	if @ex > 0
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN OPERATION_DESC;
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'WORK_ORDER_OPERATION_STEPS_ID');
	if @ex > 0
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN WORK_ORDER_OPERATION_STEPS_ID;
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'TRANS_TYPE');
	if @ex > 0
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN TRANS_TYPE;
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'ERROR_CODE');
	if @ex > 0
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN ERROR_CODE;
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'OPERATION_REMARKS');
	if @ex > 0
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN OPERATION_REMARKS;
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'ERROR_MSG');
	if @ex > 0
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN ERROR_MSG;
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'WORK_ORDER_ROUTE_HEADER_ID');
	if @ex > 0
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN WORK_ORDER_ROUTE_HEADER_ID;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'FACTORY_CODE');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN FACTORY_CODE;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WO_ROUTING_TEMPLATE');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN WO_ROUTING_TEMPLATE;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WORK_ORDER_REVISION');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN WORK_ORDER_REVISION;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'PLAN_APPROVAL_STATUS');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN PLAN_APPROVAL_STATUS;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WO_ROUTING_TEMPLATE_REV');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN WO_ROUTING_TEMPLATE_REV;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'TEMPLATE_ROUTE_CODE_USED');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN TEMPLATE_ROUTE_CODE_USED;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'TEMPLATE_ROUTE_NUMBER_USED');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN TEMPLATE_ROUTE_NUMBER_USED;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WO_PRIORITY');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN WO_PRIORITY;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'ROUTE_RELEASED');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN ROUTE_RELEASED;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'SN_PATTERN');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN SN_PATTERN;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'CHANGE_EVENT_PARENT_WORK_ORDER');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN CHANGE_EVENT_PARENT_WORK_ORDER;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'ADDDATE');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN ADDDATE;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WHO_MODIFIED_ROUTING');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN WHO_MODIFIED_ROUTING;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'CUSTOMER_ID');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN CUSTOMER_ID;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'SUBJOB_NUM');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN SUBJOB_NUM;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'ROUTING_FROM_HOST');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN ROUTING_FROM_HOST;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'PLAN_NUMBER');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN PLAN_NUMBER;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'ATTACHMENT_GRP');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN ATTACHMENT_GRP;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'JOBDATE');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN JOBDATE;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'PLAN_REVISION');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN PLAN_REVISION;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'PLANNING_APPROVAL_TYPE');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN PLANNING_APPROVAL_TYPE;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'CHANGE_EVENT_NUM');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN CHANGE_EVENT_NUM;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WO_OFFSET');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN WO_OFFSET;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'DATE_MODIFIED_ROUTING');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN DATE_MODIFIED_ROUTING;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'ROUTE_REV');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN ROUTE_REV;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'TEMPLATE_ROUTE_REV_USED');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN TEMPLATE_ROUTE_REV_USED;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'ROUTE_TYPE');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN ROUTE_TYPE;
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'TEMPLATE_ROUTING_SEQ_ID_USED');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER DROP COLUMN TEMPLATE_ROUTING_SEQ_ID_USED;
	end;
	
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go




