/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/27/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New column APPLIES_TO_RSK in Table G_MOTD_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210727f'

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

  set @ex = dbo.columnExists('G_MOTD_EXT', 'APPLIES_TO_RSK');
	if @ex < 1
	begin
		ALTER TABLE G_MOTD_EXT ADD APPLIES_TO_RSK NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go