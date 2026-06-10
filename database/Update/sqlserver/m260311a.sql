/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Pranay Rane
   date: 03/11/2026
   versions: 10.19.11
   issue: Bug 2517554 - Multiple receivers do not show proper lot quantities in nc
   desc: Multiple receivers do not show proper lot quantities in nc
   New Fields: LOT_QTY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm260311a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.11';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
    PRINT 'execute ' + @filename
    -- ----------------------------------------------------------------------
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Add LOT_QTY column if it doesn't exist
    set @cnt = dbo.columnExists('NC_MULTIPLE_RECEIVERS', 'LOT_QTY');
    if @cnt < 1
    begin
        PRINT 'Adding LOT_QTY column to NC_MULTIPLE_RECEIVERS';
        ALTER TABLE NC_MULTIPLE_RECEIVERS ADD LOT_QTY NUMERIC(14,4) DEFAULT 0;
        PRINT 'Successfully added LOT_QTY column';
    end
    else
    begin
        PRINT 'LOT_QTY column already exists in NC_MULTIPLE_RECEIVERS';
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
