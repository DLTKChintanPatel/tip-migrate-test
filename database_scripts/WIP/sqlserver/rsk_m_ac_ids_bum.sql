/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 04/14/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add columns RSK_ACCESS column in AC_IDS_BUM_EXT and AC_IDS_BUM_AUDIT_EXT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm_ac_ids_bum'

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

	set @ex = dbo.columnExists('AC_IDS_BUM_EXT', 'RSK_ACCESS');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS_BUM_EXT ADD RSK_ACCESS NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;

	set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT_EXT', 'RSK_ACCESS');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS_BUM_AUDIT_EXT ADD RSK_ACCESS NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
