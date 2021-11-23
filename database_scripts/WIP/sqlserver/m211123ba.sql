/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index on table RI_SAMP_LEVEL_HIST

*/

DECLARE @filename varchar(10)
select @filename = 'm211123ba'
DECLARE @res int
DECLARE @ex int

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
  --      Put all SQL statements here
  -- ----------------------------------------------------------------------

  SET @ex = dbo.indexExists('RI_SAMP_LEVEL_HIST', 'RI_SAMP_LEVEL_HIST002');
  IF @ex < 1
  BEGIN
	CREATE INDEX RI_SAMP_LEVEL_HIST002 ON RI_SAMP_LEVEL_HIST (PLAN_CODE, RI_MASTER_PK, BUSINESS_UNIT);
  END;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go