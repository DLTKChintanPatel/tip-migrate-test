/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 10/xx/2022
   versions: 10.0.0.17
      issue: TWJ-8168
       desc: Change CLS status to CMP for existing Work Orders.
*/

DECLARE @filename varchar(10)
select @filename = 'm2210xxa'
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
		UPDATE G_WORK_ORDERS SET WORK_ORDER_STATUS = 'CMP' 
		WHERE WORK_ORDER_STATUS = 'CLS';
	END;
	
	BEGIN
		UPDATE G_WORK_ORDERS_AUDIT SET WORK_ORDER_STATUS = 'CMP' 
		WHERE WORK_ORDER_STATUS = 'CLS';
	END;
	
 
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go