/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 10/29/2019
   versions: WEB
      issue: 
       desc: Add missing column
 New Fields: 	
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191029a'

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
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'PLAN_APPROVAL_STATUS');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD PLAN_APPROVAL_STATUS NVARCHAR(8);	
	end;
	execute update_end_step @p_update_filename = @filename;
end
go

