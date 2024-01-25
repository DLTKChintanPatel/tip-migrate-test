/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table STG_WORD_ORDER_OPERATION_STEPS, TCM_ALLOC_STAT, TCM_INV_STAT, TCM_INVENTORY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211124f'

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

    	
  SET @ex = dbo.indexExists('STG_WORK_ORDER_OPERATION_STEPS', 'STG_WO_OPERATION_STEPS001');
  IF @ex < 1
  BEGIN
         CREATE  INDEX STG_WO_OPERATION_STEPS001 ON STG_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, TRANS_TYPE, WORK_ORDER_ROUTE_HEADER_ID, R_STATUS)
  END;

  SET @ex = dbo.indexExists('TCM_ALLOC_STAT', 'TCM_ALLOC_STAT002');
  IF @ex < 1
  BEGIN
         CREATE INDEX TCM_ALLOC_STAT002 ON TCM_ALLOC_STAT (DEFAULT_FOR_NEW_ALLOC, BUSINESS_UNIT)
  END;

	
  SET @ex = dbo.indexExists('TCM_INV_STAT', 'TCM_INV_STAT002');
  IF @ex < 1
  BEGIN
        CREATE INDEX TCM_INV_STAT002 ON TCM_INV_STAT (BUSINESS_UNIT, DEFAULT_FOR_TRACE_CONFIG, R_STATUS)
  END;

  SET @ex = dbo.indexExists('TCM_INV_STAT','TCM_INV_STAT003');
  IF @ex < 1
  BEGIN
        CREATE INDEX TCM_INV_STAT003 ON TCM_INV_STAT (DEFAULT_FOR_NEW, STATUS, BUSINESS_UNIT)
  END;
    
  	
  SET @ex = dbo.indexExists('TCM_INVENTORY', 'TCM_INVENTORY002');
  IF @ex < 1
  BEGIN
       CREATE INDEX TCM_INVENTORY002 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, BUSINESS_UNIT ,R_STATUS)
  END;

  SET @ex = dbo.indexExists('TCM_INVENTORY','TCM_INVENTORY003');
  IF @ex < 1
  BEGIN
       CREATE INDEX TCM_INVENTORY003 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, BUSINESS_UNIT ,PART_NUMBER, R_STATUS)
  END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go