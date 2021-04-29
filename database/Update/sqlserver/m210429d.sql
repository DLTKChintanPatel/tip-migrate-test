/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 04/29/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: Update G_ROUTE_OPERATION_STEPS and G_WORK_ORDER_OPERATION_STEPS records
	         to ensure that records' G_OPERATION_HIST_PK field is NULL in preparation
			 for setting this field automatically.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210429d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	
	  UPDATE G_ROUTE_OPERATION_STEPS SET G_OPERATION_HIST_PK = NULL;
	  
	  UPDATE G_WORK_ORDER_OPERATION_STEPS SET G_OPERATION_HIST_PK = NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go