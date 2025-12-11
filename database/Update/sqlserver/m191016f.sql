/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/16/2019
    versions: WEB
      issue: 
       desc: Update G_ROUTE_OPERATION_STEPS001 constraint
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191016f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	if exists (select * from sysindexes where name = 'G_ROUTE_OPERATION_STEPS001')
		DROP INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191016f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
	DECLARE @useNewColumnNames bit = 0;
	IF COL_LENGTH('G_ROUTE_OPERATION_STEPS', 'AUDIT_TRAIL_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

	if Not exists (select * from sysindexes where name = 'G_ROUTE_OPERATION_STEPS001')
	BEGIN
		IF @useNewColumnNames = 1
			CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001
			ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE,AUDIT_TRAIL_REVISION,ROUTE_NUMBER,STEP_ORDER,STEP_ORDER_SUB,ROUTING_SEQUENCE_ID,HOST_ITEMID,BUSINESS_UNIT,PLAN_NUMBER,PLAN_REVISION);
		ELSE
			CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001
			ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE,ROUTE_REV,ROUTE_NUMBER,STEP_ORDER,STEP_ORDER_SUB,ROUTING_SEQUENCE_ID,HOST_ITEMID,BUSINESS_UNIT,PLAN_NUMBER,PLAN_REVISION);
	END;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
