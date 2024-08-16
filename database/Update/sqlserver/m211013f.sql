/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/13/2021
   versions: 10.0.0.16
      issue: TWJ-5856
       desc: New column APPLIES_TO_CM in Table G_MOTD_EXT and G_CATEGORY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211013f'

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

	set @ex = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'SEND_EMAIL_AT_STATUS_WAITING');
	if @ex < 1
	begin
		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD SEND_EMAIL_AT_STATUS_WAITING NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'ACTIVATE_PARALLEL_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD ACTIVATE_PARALLEL_EMAIL NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go