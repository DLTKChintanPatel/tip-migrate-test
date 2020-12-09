/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 11/15/2019
   versions: 10.0.0.07
      issue: 
       desc: Add field for IP inspection deletion security 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191115b'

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
	set @ex = dbo.columnExists('IP_PWADMIN', 'ALLOW_INSP_DELETE');
	if @ex < 1
	begin
		alter table IP_PWADMIN add ALLOW_INSP_DELETE nvarchar(1) default 'F';	
	end;
	
	-------------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-------------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go