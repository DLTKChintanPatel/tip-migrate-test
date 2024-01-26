/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
      desc: Add Index on tables: 
       RI_SRC_RESULT
       RI_TRANSACT
       RSK_APPR
*/

DECLARE @filename varchar(10)
select @filename = 'm211124n'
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

  SET @ex = dbo.indexExists('RI_SRC_RESULT', 'RI_SRC_RESULT002');
  IF @ex < 1
  BEGIN
	CREATE INDEX RI_SRC_RESULT002 ON RI_SRC_RESULT (BUSINESS_UNIT , SRCSN, CRIT_CODE, CRIT_SN, CRIT_TYPE);
  END;
  
  SET @ex = dbo.indexExists('RI_TRANSACT', 'RI_TRANSACT008');
  IF @ex < 1
  BEGIN
	CREATE INDEX RI_TRANSACT008 ON RI_TRANSACT (BUSINESS_UNIT, RECEIVER_NUM);
  END;

  SET @ex = dbo.indexExists('RSK_APPR', 'RSK_APPR002');
  IF @ex < 1
  BEGIN
	CREATE INDEX RSK_APPR002 ON RSK_APPR (RSKSN, BUSINESS_UNIT);
  END;
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go