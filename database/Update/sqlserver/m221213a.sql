/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 12/13/2022
   versions: 10.0.0.17
   issue: TWJ-8420
   desc:  Add new index for G_WORK_ORDER_PICK_LIST to improve performance
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221213a'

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

    SET @ex = dbo.indexExists('G_WORK_ORDERS_PICK_LIST', 'G_WORK_ORDERS_PICK_LIST005');
    IF @ex < 1
    BEGIN
       CREATE INDEX G_WORK_ORDERS_PICK_LIST005 ON G_WORK_ORDERS_PICK_LIST (WORK_ORDER, BUSINESS_UNIT, COMPONENT, LL_COMPONENT_BOM_CONFIG_ID, R_STATUS);
    END;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go