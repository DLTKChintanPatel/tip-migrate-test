/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/09/2025
   versions: 10.19.1
      issue: 2322727
       desc: Updating PLAN_APPROVAL_STATUS  = 'APPROVED' for existing database records having PLAN_NUMBER  = 0
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select  @filename = 'm250409a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.1';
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
	

	set @ex = dbo.columnExists('G_OPERATION_EXT', 'PLAN_APPROVAL_STATUS');
	if @ex > 0
	begin
	  UPDATE G_OPERATION_EXT SET PLAN_APPROVAL_STATUS = 'APPROVED' WHERE PLAN_NUMBER = 0;
	end;
	 			

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go