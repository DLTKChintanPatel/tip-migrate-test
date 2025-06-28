/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: mwi
       date: 10/26/2021
   versions: 10.0.0.16
      issue: TCS-1277
       desc: Add additional performance indexes
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211026b'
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
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------	
	
	set @ex = dbo.indexExists('G_EMAIL_MSG_WEB', 'G_EMAIL_MSG_WEB002');
	if @ex < 1
	begin
	    CREATE INDEX G_EMAIL_MSG_WEB002 ON G_EMAIL_MSG_WEB (BUSINESS_UNIT, SENT_DATE, R_STATUS, G_EMAIL_MSG_WEB_PK);
	end;
	
	set @ex = dbo.indexExists('STG_PO_LINE_ITEM', 'STG_PO_LINE_ITEM001');
	if @ex < 1
	begin
	    CREATE INDEX STG_PO_LINE_ITEM001 ON STG_PO_LINE_ITEM (BUSINESS_UNIT, R_STATUS, TRANS_TYPE, HOST_LAST_IMPORT_DATE);
	end;
	
	set @ex = dbo.indexExists('STG_PO_LINE_ITEM_CLAUSE', 'STG_PO_LINE_ITEM_CLAUSE001');
	if @ex < 1
	begin
	    CREATE INDEX STG_PO_LINE_ITEM_CLAUSE001 ON STG_PO_LINE_ITEM_CLAUSE (BUSINESS_UNIT, R_STATUS, TRANS_TYPE, HOST_LAST_IMPORT_DATE);
	end;
	
	set @ex = dbo.indexExists('STG_RECEIVER', 'STG_RECEIVER001');
	if @ex < 1
	begin
	    CREATE INDEX STG_RECEIVER001 ON STG_RECEIVER (BUSINESS_UNIT, R_STATUS, TRANS_TYPE, HOST_ORDER_NUMBER, HOST_LAST_IMPORT_DATE);
	end;
	
	set @ex = dbo.indexExists('STG_RECEIVER_DATES', 'STG_RECEIVER_DATES001');
	if @ex < 1
	begin
	    CREATE INDEX STG_RECEIVER_DATES001 ON STG_RECEIVER_DATES (BUSINESS_UNIT, R_STATUS, RECEIVER_NUM, LOT_QTY, ERROR_CODE, STG_RECEIVER_DATES_ID, HOST_LAST_IMPORT_DATE);
	end;
	
	set @ex = dbo.indexExists('STG_SERIAL_NUM', 'STG_SERIAL_NUM001');
	if @ex < 1
	begin
	    CREATE INDEX STG_SERIAL_NUM001 ON STG_SERIAL_NUM (BUSINESS_UNIT, R_STATUS, RECEIVER_NUM, TRANS_TYPE, HOST_LAST_IMPORT_DATE);
	end;	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
