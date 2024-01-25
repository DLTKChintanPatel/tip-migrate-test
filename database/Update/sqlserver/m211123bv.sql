/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_STANDARD_DISP
*/

DECLARE @filename varchar(10)
select @filename = 'm211123bv'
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
  
  SET @ex = dbo.indexExists('G_STANDARD_DISP', 'G_STANDARD_DISP002');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_STANDARD_DISP002 ON G_STANDARD_DISP (SHORT_DESC, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('G_STANDARD_DISP', 'G_STANDARD_DISP003');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_STANDARD_DISP003 ON G_STANDARD_DISP (BUSINESS_UNIT, R_STATUS, SHORT_DESC);
  END;
  
  SET @ex = dbo.indexExists('G_STANDARD_DISP', 'G_STANDARD_DISP004');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_STANDARD_DISP004 ON G_STANDARD_DISP (BUSINESS_UNIT, UNIQUESN, R_STATUS);
  END;
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go