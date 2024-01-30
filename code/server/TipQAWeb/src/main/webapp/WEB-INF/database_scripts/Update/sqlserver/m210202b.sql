/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Chintan Patel
   date: 02/02/2021
   versions: 10.0.0.16
   issue: 42724
   desc: Add INSPECTION_STATUS_CODE to the STG_RECEIVER table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210202b'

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

        set @ex = dbo.columnExists('STG_RECEIVER', 'INSPECTION_STATUS_CODE');
        if @ex < 1
        begin
            ALTER TABLE STG_RECEIVER ADD INSPECTION_STATUS_CODE NVARCHAR(25) DEFAULT 'NOT INSPECTED';
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go