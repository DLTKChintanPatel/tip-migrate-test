/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/14/2022
   versions: 10.0.0.17
      issue: TWJ-6397
       desc: New column LOCK_PROGRAM_FLD in Table DM_TYPE_EXT and DM_TYPE_EXT_HIST and
	   		 New column PROGRAM_VALIDATE in Table G_UI_ELEMENTS and
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220214a'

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

	set @ex = dbo.columnExists('DM_TYPE_EXT', 'LOCK_PROGRAM_FLD');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE_EXT ADD LOCK_PROGRAM_FLD NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('DM_TYPE_EXT_HIST', 'LOCK_PROGRAM_FLD');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE_EXT_HIST ADD LOCK_PROGRAM_FLD NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;

    set @ex = dbo.columnExists('DM_TYPE_EXT', 'PROGRAM_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE_EXT ADD PROGRAM_VALIDATE NVARCHAR(1) NOT NULL DEFAULT 'O' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('DM_TYPE_EXT_HIST', 'PROGRAM_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE_EXT_HIST ADD PROGRAM_VALIDATE NVARCHAR(1) NOT NULL DEFAULT 'O' WITH VALUES;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go