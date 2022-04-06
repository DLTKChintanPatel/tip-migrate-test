/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: MM/DD/2022
   versions: 10.0.0.17
      issue: TWJ-4619
       desc: Update field value STEP_QTY in table G_WORK_ORDER_OPERATION_STEPS for previous records
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm22MMDDy'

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

	

  set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'STEP_QTY');
  if @ex > 0
  begin
    UPDATE
	    G_WORK_ORDER_OPERATION_STEPS
        SET
            STEP_QTY = WO.ORDER_QTY
        FROM
            G_WORK_ORDER_OPERATION_STEPS AS ST
        INNER JOIN G_WORK_ORDERS AS WO ON
            WO.WORK_ORDER = ST.WORK_ORDER
	        AND WO.BUSINESS_UNIT = ST.BUSINESS_UNIT
  end;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go