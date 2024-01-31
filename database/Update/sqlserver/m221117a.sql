/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/17/2022
   versions: 10.0.0.17
      issue: TWJ-8212
       desc: Add Total Run Hours column into G_WORK_ORDER_OPERATION_STEPS.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221117a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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

        set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'TOTAL_RUN_HOURS');
            if @ex < 1
        begin
            ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD TOTAL_RUN_HOURS NUMERIC(36,4) NULL;
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
