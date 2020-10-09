/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/09/2020
   versions: 10.0.0.15
      issue: TWJ-783
       desc: Add new column ALLOW_REASSIGN_EMAIL_CC in Table APQ_PWADMIN
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201009a'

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

  set @ex = dbo.columnExists('APQ_PWADMIN', 'ALLOW_REASSIGN_EMAIL_CC');
	if @ex < 1
	begin
		ALTER TABLE APQ_PWADMIN 
        ADD ALLOW_REASSIGN_EMAIL_CC NVARCHAR(1) NOT NULL 
        CONSTRAINT D_APQ_PWADMIN_ALLOW_REASSIGN_EMAIL_CC
        DEFAULT ('F');
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go