/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Chintan Patel
   date: 02/01/2021
   versions: 10.0.0.16
   issue: 42724
   desc: Add QTY_CORRECTED to the RI_PO_DISTRIBUTIONS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210201a'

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

        set @ex = dbo.columnExists('RI_PO_DISTRIBUTIONS', 'QTY_CORRECTED');
        if @ex < 1
        begin
            ALTER TABLE RI_PO_DISTRIBUTIONS add QTY_CORRECTED numeric(14,4) DEFAULT 0;
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go