/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Aayush
       date: 08/28/2025
   versions: 10.19.5
      issue: 2379897
       desc: Update preventCompleteWoNc to dropdown instead of true/false
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm250828a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.5';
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

	set @ex = dbo.columnExists('IP_TYPE', 'PREVENT_COMPLETE_WO_NC');
	if @ex > 0
	begin
	  UPDATE IP_TYPE SET PREVENT_COMPLETE_WO_NC = 'N' WHERE PREVENT_COMPLETE_WO_NC = 'F';
	end;
	
	set @ex = dbo.columnExists('IP_TYPE', 'PREVENT_COMPLETE_WO_NC');
	if @ex > 0
	begin
	  UPDATE IP_TYPE SET PREVENT_COMPLETE_WO_NC = 'P' WHERE PREVENT_COMPLETE_WO_NC = 'T';
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
