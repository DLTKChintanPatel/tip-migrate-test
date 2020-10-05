/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/05/2020
   versions: 10.0.0.15
      issue: TWJ-1035
       desc: Add DISCREPANCY_DESC and DISPOSITION_DESC column to NC_TYPE_EXT and NC_TYPE_EXT_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201005c'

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

	set @ex = dbo.columnExists('NC_TYPE_EXT', 'DISCREPANCY_DESC');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD DISCREPANCY_DESC NVARCHAR(30);
	end;

	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'DISCREPANCY_DESC');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD DISCREPANCY_DESC NVARCHAR(30);
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'DISPOSITION_DESC');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD DISPOSITION_DESC NVARCHAR(30);
	end;

	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'DISPOSITION_DESC');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD DISPOSITION_DESC NVARCHAR(30);
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
