/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/19/2022
   versions: 10.0.0.17
      issue: TWJ-8802
       desc: Clear Host Order Number from RI_TRANSACT and RI_TRANSACT_HIST table if associated RI_RECORD is not host traceable
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221219c'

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
  
  -- For RI_TRANSACT table
    set @ex = dbo.columnExists('RI_TRANSACT', 'HOST_ORDER_NUMBER');
    if @ex > 0
    begin
      UPDATE RI_TRANSACT 
      SET HOST_ORDER_NUMBER = NULL
      FROM RI_TRANSACT
      INNER JOIN RI_RECORD
      ON RI_TRANSACT.RECEIVER_NUM = RI_RECORD.RECEIVER_NUM AND RI_TRANSACT.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT 
      WHERE RI_RECORD.TRACE_FROM_HOST IS NULL
      AND RI_TRANSACT.HOST_ORDER_NUMBER IS NOT NULL;
    end;


  -- For RI_TRANSACT_HIST table
    set @ex = dbo.columnExists('RI_TRANSACT_HIST', 'HOST_ORDER_NUMBER');
    if @ex > 0
    begin
      UPDATE RI_TRANSACT_HIST 
      SET HOST_ORDER_NUMBER = NULL
      FROM RI_TRANSACT_HIST
      INNER JOIN RI_RECORD
      ON RI_TRANSACT_HIST.RECEIVER_NUM = RI_RECORD.RECEIVER_NUM AND RI_TRANSACT_HIST.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT 
      WHERE RI_RECORD.TRACE_FROM_HOST IS NULL
      AND RI_TRANSACT_HIST.HOST_ORDER_NUMBER IS NOT NULL;
    end;
    
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go