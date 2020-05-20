/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: 
       desc: STG_WORK_ORDER_OPERATION_STEPS  make OPERATION_CODE, STEP_ORDER nullable
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190731b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
    IF COL_LENGTH('STG_WORK_ORDER_OPERATION_STEPS','OPERATION_CODE') IS NOT NULL
      ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN OPERATION_CODE nvarchar(15) NULL;
    
    IF COL_LENGTH('STG_WORK_ORDER_OPERATION_STEPS','STEP_ORDER') IS NOT NULL
      ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN STEP_ORDER numeric(10,0) NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go