/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/08/2021
   versions: 10.0.0.16
      issue: TWJ-2081
       desc: Add SECURITY_GROUPS, APPROVAL_GROUP in STG_PERSONNEL table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210908a'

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
	
	set @ex = dbo.columnExists('STG_PERSONNEL', 'APPROVAL_GROUP');
	if @ex < 1
	begin
		ALTER TABLE STG_PERSONNEL ADD APPROVAL_GROUP NVARCHAR(64) NULL;
	end;

	set @ex = dbo.columnExists('STG_PERSONNEL', 'SECURITY_GROUPS');
	if @ex < 1
	begin
		ALTER TABLE STG_PERSONNEL ADD SECURITY_GROUPS NVARCHAR(MAX) NULL;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go