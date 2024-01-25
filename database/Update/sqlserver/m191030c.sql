/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/30/2019
   versions: WEB
      issue: TQ-1237
       desc: Add PLAN_APPROVAL_STATUS column for G_WORK_ORDER_OPERATION_STEPS table
 New Fields: PLAN_APPROVAL_STATUS
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191030c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	UPDATE G_WORK_ORDER_OPERATION_STEPS SET PLAN_APPROVAL_STATUS = 'APPROVED' WHERE PLAN_APPROVAL_STATUS IS NULL;
	execute update_end_step @p_update_filename = @filename;
end
go
