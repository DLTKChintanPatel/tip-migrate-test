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
	IF (EXISTS( select * from sysobjects where name = 'INT_ROUTE_CODE') AND COL_LENGTH('INT_ROUTE_CODE','OPERATION_REMARKS') IS NOT NULL)
	 Alter table INT_ROUTE_CODE alter column OPERATION_REMARKS nvarchar(MAX);
	 
	IF (EXISTS( select * from sysobjects where name = 'INT_ROUTE_CODE') AND COL_LENGTH('INT_ROUTE_CODE','STEP_ORDER_SUB') IS NOT NULL)
	 Alter table INT_ROUTE_CODE ADD STEP_ORDER_SUB numeric(10,0);

	IF (EXISTS( select * from sysobjects where name = 'INT_WORK_ORDER_OPERATION_STEPS') AND COL_LENGTH('INT_WORK_ORDER_OPERATION_STEPS','OPERATION_REMARKS') IS NOT NULL)
	 Alter table INT_WORK_ORDER_OPERATION_STEPS alter column OPERATION_REMARKS nvarchar(MAX);
    
	IF (EXISTS( select * from sysobjects where name = 'INT_WORK_ORDER_OPERATION_STEPS') AND COL_LENGTH('INT_WORK_ORDER_OPERATION_STEPS','STEP_ORDER_SUB') IS NOT NULL)
	 Alter table INT_WORK_ORDER_OPERATION_STEPS ADD STEP_ORDER_SUB numeric(10,0);
	

	IF (EXISTS( select * from sysobjects where name = 'INT_SN_BOM_LOWER') AND COL_LENGTH('INT_SN_BOM_LOWER','LL_PART_REV') IS NOT NULL)
	 Alter table INT_SN_BOM_LOWER alter column LL_PART_REV nvarchar(10);
	IF (EXISTS( select * from sysobjects where name = 'INT_SN_BOM_UPPER') AND COL_LENGTH('INT_SN_BOM_UPPER','UL_PART_REV') IS NOT NULL)
	 Alter table INT_SN_BOM_UPPER alter column UL_PART_REV nvarchar(10);
	IF (EXISTS( select * from sysobjects where name = 'INT_SN_CONFIG') AND COL_LENGTH('INT_SN_CONFIG','UPPER_REVISION') IS NOT NULL)
	 Alter table INT_SN_CONFIG alter column UPPER_REVISION nvarchar(10);
	IF (EXISTS( select * from sysobjects where name = 'INT_SN_CONFIG') AND COL_LENGTH('INT_SN_CONFIG','LOWER_REVISION') IS NOT NULL) 
	 Alter table INT_SN_CONFIG alter column LOWER_REVISION nvarchar(10);
	IF (EXISTS( select * from sysobjects where name = 'INT_WO_PICK_LIST') AND COL_LENGTH('INT_WO_PICK_LIST','COMPONENT_REV') IS NOT NULL) 
	 Alter table INT_WO_PICK_LIST alter column COMPONENT_REV nvarchar(10);
	IF (EXISTS( select * from sysobjects where name = 'G_WORK_ORDERS_PICK_LIST') AND COL_LENGTH('G_WORK_ORDERS_PICK_LIST','COMPONENT_REV') IS NOT NULL)
	 Alter table G_WORK_ORDERS_PICK_LIST alter column COMPONENT_REV nvarchar(10);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
