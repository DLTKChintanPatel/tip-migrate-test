/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Tanvi
       date: 06/26/2019
   versions: 7.10.9
      issue: 36610, 36611, 36430
       desc: Increase field size for Operation Remarks and Part Revision. Add Step Order Sub to interface tables.  
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190626a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	Alter table INT_ROUTE_CODE alter column OPERATION_REMARKS nvarchar(MAX);
	set @ex = dbo.columnExists('INT_ROUTE_CODE', 'STEP_ORDER_SUB');
	if @ex < 1
	begin
		Alter table INT_ROUTE_CODE ADD STEP_ORDER_SUB numeric(10,0);	
	end;

	Alter table INT_WORK_ORDER_OPERATION_STEPS alter column OPERATION_REMARKS nvarchar(MAX);
	set @ex = dbo.columnExists('INT_WORK_ORDER_OPERATION_STEPS', 'STEP_ORDER_SUB');
	if @ex < 1
	begin
		Alter table INT_WORK_ORDER_OPERATION_STEPS ADD STEP_ORDER_SUB numeric(10,0);	
	end;

	Alter table INT_SN_BOM_LOWER alter column LL_PART_REV nvarchar(10);
	Alter table INT_SN_BOM_UPPER alter column UL_PART_REV nvarchar(10);
	Alter table INT_SN_CONFIG alter column UPPER_REVISION nvarchar(10);
	Alter table INT_SN_CONFIG alter column LOWER_REVISION nvarchar(10);
	Alter table INT_WO_PICK_LIST alter column COMPONENT_REV nvarchar(10);
	Alter table G_WORK_ORDERS_PICK_LIST alter column COMPONENT_REV nvarchar(10);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
