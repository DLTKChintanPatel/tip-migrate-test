/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 07/07/2020
   versions: WEB
      issue: TWJ-276
       desc: Updating G_BUSINESS_UNIT to support adding Escalation Level Limit and Escalation Limit Exceded Contact(s)
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200707a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'ESC_LEVEL_LIMIT');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT ADD ESC_LEVEL_LIMIT NUMERIC(10, 0) NULL;
	end;

	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'ESC_LIMIT_EXC_CONTACT');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT ADD ESC_LIMIT_EXC_CONTACT NVARCHAR(8) NULL;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go