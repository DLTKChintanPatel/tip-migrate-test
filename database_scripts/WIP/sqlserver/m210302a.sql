/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Selva
   date: 03/02/2021
   versions: 10.0.0.16
   issue: TWJ-3903
   desc: New column OPERATOR in Table G_WORK_ORDER_OPERATION_STEPS
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm210302a'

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

        set @ex = dbo.columnExists('[G_WORK_ORDER_OPERATION_STEPS]', 'OPERATOR');
    if @ex < 1
    begin
        ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD OPERATOR NVARCHAR(8);

    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go