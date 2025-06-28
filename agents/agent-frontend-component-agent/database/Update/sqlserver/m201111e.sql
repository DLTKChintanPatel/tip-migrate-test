/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 11/11/2020
   versions: 10.0.0.15
      issue: OT-41781
       desc: New column DENY_APP_ACCESS in Table AC_SECURITY_GROUP_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201111e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

    set @ex = dbo.columnExists('AC_SECURITY_GROUP_EXT', 'DENY_APP_ACCESS');
	if @ex < 1
	begin
		ALTER TABLE AC_SECURITY_GROUP_EXT ADD DENY_APP_ACCESS NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go