/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/12/2025
   versions: 10.19
      issue: 2323107
       desc: Updating TYPE_COST_POPUP  = 'N' for existing database records having TYPE_COST_POPUP  = 'A' as AM Cost Popup is removed
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select  @filename = 'm250312a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	

	set @ex = dbo.columnExists('AM_TYPE', 'TYPE_COST_POPUP');
	if @ex > 0
	begin
	  UPDATE AM_TYPE SET TYPE_COST_POPUP = 'N' WHERE TYPE_COST_POPUP = 'A';
	end;
	 			

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go