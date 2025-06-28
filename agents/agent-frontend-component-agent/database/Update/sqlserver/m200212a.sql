/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/12/2020
      issue: TQ-2092
       desc: Remove all the route operation steps which have the plan number/ plan revision but the related MFG Plan does not exist
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200212a'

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

	DELETE FROM G_ROUTE_OPERATION_STEPS 
	WHERE G_ROUTE_OPERATION_STEPS.PLAN_NUMBER != 0
	AND G_ROUTE_OPERATION_STEPS.PLAN_REVISION != 0
	AND (SELECT COUNT(1) FROM G_MANUFACTURING_PLAN 
	  WHERE G_ROUTE_OPERATION_STEPS.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER
	  AND G_ROUTE_OPERATION_STEPS.PLAN_REVISION = G_MANUFACTURING_PLAN.PLAN_REVISION
	  AND G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT = G_MANUFACTURING_PLAN.BUSINESS_UNIT) = 0;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go