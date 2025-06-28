/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/10/2020
   versions: 10.0.0.15
      issue: TWJ-1842
       desc: Altering table APQ_APPR's unique index
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201005b'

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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------
    
    set @ex = dbo.indexExists('APQ_APPR', 'APQ_APPR001');
    if @ex != 0
    begin
        DROP INDEX APQ_APPR.APQ_APPR001;
        CREATE INDEX APQ_APPR001 ON APQ_APPR (APQSN, PRESP, REVISION, BUSINESS_UNIT);
    end;
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go