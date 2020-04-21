/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 04/21/2020
   versions: 10.0.0.12
      issue: 40473
       desc: New Security Permission parameter to prevent user from Editing the “Planning Approval Type” on Mfg Plan or Work Inst
 New Fields: ALW_EDIT_APPR_TYPE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200421b'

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

	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_EDIT_APPR_TYPE');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_APPR_TYPE NVARCHAR(1);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200421b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE SFE_PWADMIN SET ALW_EDIT_APPR_TYPE = 'F' WHERE ALW_EDIT_APPR_TYPE IS NULL; 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
