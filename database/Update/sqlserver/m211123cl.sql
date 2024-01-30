/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table STG_WORK_ORDER_CUSTOMER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123cl'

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


	
  SET @ex = dbo.indexExists('STG_WORK_ORDER_CUSTOMER', 'STG_WORK_ORDER_CUSTOMER001');
  IF @ex < 1
  BEGIN
        CREATE  INDEX STG_WORK_ORDER_CUSTOMER001 ON STG_WORK_ORDER_CUSTOMER (BUSINESS_UNIT, TRANS_TYPE, R_STATUS);
  END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go