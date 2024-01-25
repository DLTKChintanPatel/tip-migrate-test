/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 12/03/2021
   versions: 10.0.0.16
      issue: TWJ-2291
       desc: Update CM_APPR001 index on CM_APPR table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211203c'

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

	set @ex = dbo.indexExists('CM_APPR', 'CM_APPR001');
	if @ex > 0
	begin
	    DROP INDEX CM_APPR001 ON CM_APPR;
	end;

	set @ex = dbo.indexExists('CM_APPR', 'CM_APPR001');
	if @ex < 1
	begin
		CREATE INDEX CM_APPR001 ON CM_APPR (CMSN, PRESP, REVISION, BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go