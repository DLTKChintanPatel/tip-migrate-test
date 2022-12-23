/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 11/17/2022
   versions: 10.0.0.17
      issue: TWJ-8212
       desc: Populate Total Run Hours column of G_WORK_ORDER_OPERATION_STEPS for older data.
*/

DECLARE @filename varchar(10)
select @filename = 'm221117b'
DECLARE @res int

DECLARE @cnt int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	BEGIN
		UPDATE G_WORK_ORDER_OPERATION_STEPS 
		SET G_WORK_ORDER_OPERATION_STEPS.TOTAL_RUN_HOURS = (G_WORK_ORDERS.ORDER_QTY * G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS)
		FROM G_WORK_ORDER_OPERATION_STEPS 
		JOIN G_WORK_ORDERS  
		ON G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER 
		AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT 
		AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS > 0
		AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN ('W','A');
	END;
 
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go