/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Aayush
       date: 08/28/2025
   versions: 10.19.5
      issue: 2379897
       desc: Update warnIpCantComplete to dropdown instead of true/false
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

	set @ex = dbo.columnExists('IP_TYPE', 'WARN_IP_CANT_COMPLETE');
	if @ex > 0
	begin
	  UPDATE IP_TYPE SET WARN_IP_CANT_COMPLETE = 'N' WHERE WARN_IP_CANT_COMPLETE = 'F';
	end;
	
	set @ex = dbo.columnExists('IP_TYPE', 'WARN_IP_CANT_COMPLETE');
	if @ex > 0
	begin
	  UPDATE IP_TYPE SET WARN_IP_CANT_COMPLETE = 'P' WHERE WARN_IP_CANT_COMPLETE = 'T';
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
