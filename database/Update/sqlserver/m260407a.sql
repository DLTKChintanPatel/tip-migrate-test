/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Nikita Patel
   date: 04/07/2026
   versions: 10.19.11
   issue: 2642319
   desc: Fix incorrect DB_FIELD value for RSK Date Due query builder field.
         m210621h.sql (TWJ-860) incorrectly inserted 'RSK_RECORD.DATE_DUE'
         instead of 'RSK_RECORD.DUE_DATE' for the RSK Date Due Q_FIELD entry.
         This caused an 'Invalid column name DATE_DUE' SQL error when filtering
         the RSK list by Date Due in the query builder.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm260407a'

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

    -- Fix incorrect DB_FIELD for RSK Date Due query builder field
    select @cnt = count(1) from Q_FIELD where DB_FIELD = 'RSK_RECORD.DATE_DUE';
    if @cnt > 0
    Begin
        UPDATE Q_FIELD SET DB_FIELD = 'RSK_RECORD.DUE_DATE' WHERE DB_FIELD = 'RSK_RECORD.DATE_DUE';
        PRINT 'Fixed RSK Date Due DB_FIELD: RSK_RECORD.DATE_DUE -> RSK_RECORD.DUE_DATE';
    End
    else
    Begin
        PRINT 'RSK Date Due DB_FIELD already correct, no update needed';
    End

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
