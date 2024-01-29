/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index on table AC_GT_ACCESS

*/

DECLARE @filename varchar(10)
select @filename = 'm211123bb'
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

  SET @ex = dbo.indexExists('AC_GT_ACCESS', 'AC_GT_ACCESS002');
  IF @ex < 1
  BEGIN
	CREATE INDEX AC_GT_ACCESS002 ON AC_GT_ACCESS (GTYPE, STOCK_ROOM, BUSINESS_UNIT);
  END;

  SET @ex = dbo.indexExists('AC_GT_ACCESS', 'AC_GT_ACCESS003');
  IF @ex < 1
  BEGIN
	CREATE INDEX AC_GT_ACCESS003 ON AC_GT_ACCESS (AC_GTSN, BUSINESS_UNIT);
  END;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go