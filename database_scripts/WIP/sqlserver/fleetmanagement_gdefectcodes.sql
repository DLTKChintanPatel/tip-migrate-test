/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 07/13/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Update G_DEFECT_CODES table to ADD APPLIES_TO_MTBF_REPORTING column
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fleetmanagement_gdefectcodes'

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
	set @ex = dbo.columnExists('G_DEFECT_CODES', 'APPLIES_TO_MTBF_REPORTING');
        if @ex < 1
	begin
	        ALTER TABLE G_DEFECT_CODES ADD APPLIES_TO_MTBF_REPORTING NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;

    end;
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
