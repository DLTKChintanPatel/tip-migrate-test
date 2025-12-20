/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/23/2020
      issue: TQ-1953
       desc: Add MRP_ROUTE_REV and ALTERNATE to the G_ROUTE_OPERATION_STEPS table and update unique index.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200129a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
	-- Conditional logic for renamed columns: ROUTE_REV → AUDIT_TRAIL_REVISION, MRP_ROUTE_REV → ROUTING_REVISION
	DECLARE @useNewColumnNames bit = 0;
	IF COL_LENGTH('G_ROUTE_OPERATION_STEPS', 'ROUTING_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

	IF COL_LENGTH('G_ROUTE_OPERATION_STEPS','MRP_ROUTE_REV') IS NULL AND COL_LENGTH('G_ROUTE_OPERATION_STEPS','ROUTING_REVISION') IS NULL
		alter table G_ROUTE_OPERATION_STEPS add MRP_ROUTE_REV nvarchar(6);
	IF COL_LENGTH('G_ROUTE_OPERATION_STEPS','ALTERNATE') IS NULL
		alter table G_ROUTE_OPERATION_STEPS add ALTERNATE nvarchar(10);

	if exists (select * from sys.indexes where name='G_ROUTE_OPERATION_STEPS001' AND object_id = OBJECT_ID('G_ROUTE_OPERATION_STEPS'))
		drop index G_ROUTE_OPERATION_STEPS.G_ROUTE_OPERATION_STEPS001;

	if Not exists (select * from sys.indexes where name='G_ROUTE_OPERATION_STEPS001' AND object_id = OBJECT_ID('G_ROUTE_OPERATION_STEPS'))
	BEGIN
		IF @useNewColumnNames = 1
			CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, AUDIT_TRAIL_REVISION, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ROUTING_REVISION, ALTERNATE);
		ELSE
			CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, ROUTE_REV, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE);
	END;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go