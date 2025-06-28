/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/22/2020
   versions: 10.0.0.15
      issue: TWJ-1927
       desc: Add new column EDIT_OWNER_WO_REVERSE in tables NC_TYPE_EXT, NC_TYPE_EXT_HIST, CA_TYPE_EXT and CA_TYPE_EXT_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201022a'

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

    set @res = dbo.columnExists('NC_TYPE_EXT', 'EDIT_OWNER_WO_REVERSE');
    if @res < 1
    begin
        ALTER TABLE NC_TYPE_EXT ADD EDIT_OWNER_WO_REVERSE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @res = dbo.columnExists('NC_TYPE_EXT_HIST', 'EDIT_OWNER_WO_REVERSE');
    if @res < 1
    begin
        ALTER TABLE NC_TYPE_EXT_HIST ADD EDIT_OWNER_WO_REVERSE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @res = dbo.columnExists('CA_TYPE_EXT', 'EDIT_OWNER_WO_REVERSE');
    if @res < 1
    begin
        ALTER TABLE CA_TYPE_EXT ADD EDIT_OWNER_WO_REVERSE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @res = dbo.columnExists('CA_TYPE_EXT_HIST', 'EDIT_OWNER_WO_REVERSE');
    if @res < 1
    begin
        ALTER TABLE CA_TYPE_EXT_HIST ADD EDIT_OWNER_WO_REVERSE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go