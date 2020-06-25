/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/25/2020
   versions: WEB
      issue: TWJ-10
       desc: Updating ALW_USR_TO_USE_FREEFORM_DATASET to match ALLOW_DASHBOARD_CONFIG field
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200625h'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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

	set @ex = dbo.columnExists('AC_SECURITY_GROUP_EXT', 'ALW_USR_TO_USE_FREEFORM_DATASET');
	if @ex =1
	begin
		UPDATE AC_SECURITY_GROUP_EXT
		SET AC_SECURITY_GROUP_EXT.ALW_USR_TO_USE_FREEFORM_DATASET = AC_SECURITY_GROUP.ALLOW_DASHBOARD_CONFIG 
		FROM AC_SECURITY_GROUP
		WHERE AC_SECURITY_GROUP_EXT.AC_SECURITY_GROUP_PK = AC_SECURITY_GROUP.AC_SECURITY_GROUP_PK
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go