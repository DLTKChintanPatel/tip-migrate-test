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

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211026b';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
  	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------	
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX G_EMAIL_MSG_WEB002 ON G_EMAIL_MSG_WEB (BUSINESS_UNIT, SENT_DATE, R_STATUS, G_EMAIL_MSG_WEB_PK)';
      EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX STG_PO_LINE_ITEM001 ON STG_PO_LINE_ITEM (BUSINESS_UNIT, R_STATUS, TRANS_TYPE, HOST_LAST_IMPORT_DATE)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX STG_PO_LINE_ITEM_CLAUSE001 ON STG_PO_LINE_ITEM_CLAUSE (BUSINESS_UNIT, R_STATUS, TRANS_TYPE, HOST_LAST_IMPORT_DATE)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX STG_RECEIVER001 ON STG_RECEIVER (BUSINESS_UNIT, R_STATUS, TRANS_TYPE, HOST_ORDER_NUMBER, HOST_LAST_IMPORT_DATE)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX STG_RECEIVER_DATES001 ON STG_RECEIVER_DATES (BUSINESS_UNIT, R_STATUS, RECEIVER_NUM, LOT_QTY, ERROR_CODE, STG_RECEIVER_DATES_ID, HOST_LAST_IMPORT_DATE)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'CREATE INDEX STG_SERIAL_NUM001 ON STG_SERIAL_NUM (BUSINESS_UNIT, R_STATUS, RECEIVER_NUM, TRANS_TYPE, HOST_LAST_IMPORT_DATE)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
	  END;	
	
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
      update_end_step(filename);
      commit;

    end;
  End If;
END;
/
Exit;
