/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_SERIAL_ASSIGN 
*/

DECLARE @filename varchar(10)
select @filename = 'm211123bm'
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
  
  SET @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN003');
  IF @ex < 1
  BEGIN
	CREATE INDEX GSERIALASSIGN003 ON G_SERIAL_ASSIGN (BUSINESS_UNIT, WORK_ORDER);
  END;
  
  SET @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN004');
  IF @ex < 1
  BEGIN
	CREATE INDEX GSERIALASSIGN004 ON G_SERIAL_ASSIGN (BUSINESS_UNIT, WORK_ORDER, SERIALNUM);
  END;
  
  SET @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN005');
  IF @ex < 1
  BEGIN
	CREATE INDEX GSERIALASSIGN005 ON G_SERIAL_ASSIGN (WORK_ORDER, LAST_OPERATION, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN006');
  IF @ex < 1
  BEGIN
	CREATE INDEX GSERIALASSIGN006 ON G_SERIAL_ASSIGN (CUST_SERIAL_NUMBER);
  END;
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go