/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Selva
       date: 06/17/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New column ALLOW_DENY_RSK_TYPE in Table AC_SECURITY_GROUP_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210618b'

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

  set @ex = dbo.columnExists('AC_SECURITY_GROUP_EXT', 'ALLOW_DENY_RSK_TYPE');
	if @ex < 1
	begin
		ALTER TABLE AC_SECURITY_GROUP_EXT ADD ALLOW_DENY_RSK_TYPE NVARCHAR(1) NOT NULL DEFAULT ('D');
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go