/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Riley
   date: 05/19/2020
   versions: 10.0.0.12
   issue: 39263
   desc:  Need URL for running document viewer without login or SSO requirements.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200519b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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

   	set @ex = dbo.columnExists('AC_IDS_BUM_EXT', 'DM_VIEWER_ONLY');
    if @ex < 1
    begin
        ALTER TABLE AC_IDS_BUM_EXT ADD DM_VIEWER_ONLY nvarchar(1) NOT NULL DEFAULT 'F';
    end;
	
	set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT_EXT', 'DM_VIEWER_ONLY');
    if @ex < 1
    begin
        ALTER TABLE AC_IDS_BUM_AUDIT_EXT ADD DM_VIEWER_ONLY nvarchar(1) NOT NULL DEFAULT 'F';
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
