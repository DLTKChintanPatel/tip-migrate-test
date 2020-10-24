/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/23/2020
   versions: 10.0.0.15
      issue: 41730
       desc: Make OP_CONTROL_MANUFACTURING in G_WORK_ORDER_OPERATION_STEPS and G_ROUTE_OPERATION_STEPS match G_OPERATION
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201023b'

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

	UPDATE G_WORK_ORDER_OPERATION_STEPS SET OP_CONTROL_MANUFACTURING = T2.OP_CONTROL_MANUFACTURING FROM G_WORK_ORDER_OPERATION_STEPS T1 INNER JOIN G_OPERATION T2 ON T1.OPERATION_CODE = T2.OPERATION_CODE AND T1.BUSINESS_UNIT = T2.BUSINESS_UNIT;

	UPDATE G_ROUTE_OPERATION_STEPS SET OP_CONTROL_MANUFACTURING = T2.OP_CONTROL_MANUFACTURING FROM G_ROUTE_OPERATION_STEPS T1 INNER JOIN G_OPERATION T2 ON T1.OPERATION_CODE = T2.OPERATION_CODE AND T1.BUSINESS_UNIT = T2.BUSINESS_UNIT;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go