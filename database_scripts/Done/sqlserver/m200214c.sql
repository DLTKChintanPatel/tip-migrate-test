/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/13/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_OPERATION table
 New Fields: HOST_LAST_MODIFIED_DATE, HOST_LAST_IMPORT_DATE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200214c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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

	EXEC sp_rename 'STG_OPERATION.ORGANIZATION_ID', 'HOST_ORGANIZATION', 'COLUMN';

	set @ex = dbo.columnExists('STG_OPERATION', 'DATE_MODIFIED');
	if @ex > 0
	begin
		ALTER TABLE STG_OPERATION DROP COLUMN DATE_MODIFIED;
	end;
	
	set @ex = dbo.columnExists('STG_OPERATION', 'WHO_MODIFIED');
	if @ex > 0
	begin
		ALTER TABLE STG_OPERATION DROP COLUMN WHO_MODIFIED;
	end;
	
	set @ex = dbo.columnExists('STG_OPERATION', 'LAST_UPDATE_DATE');
	if @ex > 0
	begin
		ALTER TABLE STG_OPERATION DROP COLUMN LAST_UPDATE_DATE;
	end;
	
	set @ex = dbo.columnExists('STG_OPERATION', 'HOST_LAST_MODIFIED_DATE');
	if @ex < 1
	begin
		ALTER TABLE STG_OPERATION ADD HOST_LAST_MODIFIED_DATE DATETIME;	
	end;
	set @ex = dbo.columnExists('STG_OPERATION', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
		ALTER TABLE STG_OPERATION ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;	
	end;
	
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
