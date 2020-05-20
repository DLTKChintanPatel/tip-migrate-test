/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/21/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: PLAN_NUMBER, PLAN_REVISION for G_WORK_ORDER_OPERATION_STEPS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191021b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
  IF COL_LENGTH('G_WORK_ORDER_OPERATION_STEPS','PLAN_NUMBER') IS NULL
    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD PLAN_NUMBER numeric(10,0) DEFAULT 0 NOT NULL;
	
  IF COL_LENGTH('G_WORK_ORDER_OPERATION_STEPS','PLAN_REVISION') IS NULL
    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD PLAN_REVISION numeric(10,0) DEFAULT 0 NOT NULL;
	
	execute update_end_step @p_update_filename = @filename;
end
go




