/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/13/2020
   versions: 10.0.0.14
      issue: TWJ-847
       desc: Add Owner Validation Field in NC TYPE EXT and CA TYPE EXT table.
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200813c'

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
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'OWNER_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD OWNER_VALIDATE nvarchar(1) NOT NULL DEFAULT 'O';
	end;

	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'OWNER_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD OWNER_VALIDATE nvarchar(1) NOT NULL DEFAULT 'O';
	end;

	set @ex = dbo.columnExists('CA_TYPE_EXT', 'OWNER_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD OWNER_VALIDATE nvarchar(1) NOT NULL DEFAULT 'O';
	end;

	set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'OWNER_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD OWNER_VALIDATE nvarchar(1) NOT NULL DEFAULT 'O';
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
