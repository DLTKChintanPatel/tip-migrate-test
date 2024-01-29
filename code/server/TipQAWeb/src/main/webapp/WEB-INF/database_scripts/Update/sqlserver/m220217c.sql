/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/17/2022
   versions: 10.0.0.17
      issue: TWJ-6079
       desc: New column APPLIES_TO_SFE in Table G_MOTD_EXT and G_CATEGORY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220217c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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

	set @ex = dbo.columnExists('G_MOTD_EXT', 'APPLIES_TO_SFE');
	if @ex < 1
	begin
		ALTER TABLE G_MOTD_EXT ADD APPLIES_TO_SFE NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_CATEGORY', 'APPLIES_TO_SFE');
	if @ex < 1
	begin
		ALTER TABLE G_CATEGORY ADD APPLIES_TO_SFE NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go