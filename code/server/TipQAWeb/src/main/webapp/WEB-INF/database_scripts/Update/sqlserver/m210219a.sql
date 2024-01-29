/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/19/2021
    versions: 10.0.0.16
      issue: TWJ-3759
       desc: Add DEFAULT_FOR_TRACE_CONFIG column into TCM_INV_STAT table
  
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210219a'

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

        set @ex = dbo.columnExists('TCM_INV_STAT', 'DEFAULT_FOR_TRACE_CONFIG');
        if @ex < 1
        begin
            ALTER TABLE TCM_INV_STAT ADD DEFAULT_FOR_TRACE_CONFIG NVARCHAR(1) DEFAULT 'F' WITH VALUES;
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go