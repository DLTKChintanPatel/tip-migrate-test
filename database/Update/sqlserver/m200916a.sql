/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/16/2020
   versions: 10.0.0.15
      issue: TWJ-774
       desc: Add columns APQ_ACCESS column in AC_IDS_BUM_EXT and AC_IDS_BUM_AUDIT_EXT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200916a'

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

	set @ex = dbo.columnExists('AC_IDS_BUM_EXT', 'APQ_ACCESS');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS_BUM_EXT ADD APQ_ACCESS NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;

	set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT_EXT', 'APQ_ACCESS');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS_BUM_AUDIT_EXT ADD APQ_ACCESS NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
