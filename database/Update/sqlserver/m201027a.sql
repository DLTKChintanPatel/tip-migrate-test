/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/27/2020
   versions: 10.0.0.15
      issue: 41730
       desc: Sync G_ROUTE_OPERATION_STEPS records for Manufacturing Plans with G_OPERATION records
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201027a'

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

	UPDATE G_ROUTE_OPERATION_STEPS
	SET OP_CONTROL_MANUFACTURING = T2.OP_CONTROL_MANUFACTURING,
	    OP_CONTROL_INSPECTION = T2.OP_CONTROL_INSPECTION,
	    OP_CONTROL_OSP = T2.OP_CONTROL_OSP,
	    REWORK_STEP = T2.REWORK_STEP,
	    LAUNCH_EXTERNAL_TYPE = T2.LAUNCH_EXTERNAL_TYPE
	FROM G_ROUTE_OPERATION_STEPS T1 INNER JOIN G_OPERATION T2
	ON T1.OPERATION_CODE = T2.OPERATION_CODE
	AND T1.BUSINESS_UNIT = T2.BUSINESS_UNIT
	AND T1.OPCODE_REVISION = T2.REVISION
	AND T1.PLAN_NUMBER = T2.PLAN_NUMBER
	AND T1.PLAN_REVISION = T2.PLAN_REVISION
	AND T2.PLAN_NUMBER <> 0;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
