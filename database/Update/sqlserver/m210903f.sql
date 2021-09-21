/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/03/2021
   versions: 10.0.0.16
      issue: TWJ-3695
       desc: Added OP_CONTROL_INSPECTION, OP_CONTROL_MANUFACTURING, OP_CONTROL_OSP columns to STG_OPERATION
 New Fields: OP_CONTROL_INSPECTION 
             OP_CONTROL_MANUFACTURING 
             OP_CONTROL_OSP 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210903f'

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
    set @ex = dbo.columnExists('STG_OPERATION', 'OP_CONTROL_INSPECTION');
	if @ex < 1
	begin
		ALTER TABLE STG_OPERATION ADD OP_CONTROL_INSPECTION NVARCHAR(1) NULL DEFAULT 'F' WITH VALUES;
	end;

    set @ex = dbo.columnExists('STG_OPERATION', 'OP_CONTROL_MANUFACTURING');
	if @ex < 1
	begin
		ALTER TABLE STG_OPERATION ADD OP_CONTROL_MANUFACTURING NVARCHAR(1) NULL DEFAULT 'F' WITH VALUES;
	end;

    set @ex = dbo.columnExists('STG_OPERATION', 'OP_CONTROL_OSP');
	if @ex < 1
	begin
		ALTER TABLE STG_OPERATION ADD OP_CONTROL_OSP NVARCHAR(1) NULL DEFAULT 'F' WITH VALUES;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
