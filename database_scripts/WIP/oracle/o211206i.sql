/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: 10.0.0.16
      issue: TWJ-6386
       desc: Add new columns in STG_INV_TRANSACTIONS , G_LOT_TRANSACTIONS, G_SN_TRANSACTIONS, G_HOST_TRANS table for Deltek Inventory agent
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	record_exists number := 0;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211206i';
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
		
		------------------------ STG_INV_TRANSACTIONS --------------------------
		BEGIN
			execute immediate 'ALTER TABLE STG_INV_TRANSACTIONS ADD INV_ABREV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE STG_INV_TRANSACTIONS ADD RAW_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE STG_INV_TRANSACTIONS ADD SUB_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE STG_INV_TRANSACTIONS ADD COM_STOCK_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE STG_INV_TRANSACTIONS ADD COMMON_STOCK_FL VARCHAR2(1 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE STG_INV_TRANSACTIONS ADD MRP_OP VARCHAR2(1 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		------------------------ G_LOT_TRANSACTIONS --------------------------
		
		BEGIN
			execute immediate 'ALTER TABLE G_LOT_TRANSACTIONS ADD INV_ABREV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_LOT_TRANSACTIONS ADD RAW_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_LOT_TRANSACTIONS ADD SUB_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_LOT_TRANSACTIONS ADD COM_STOCK_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_LOT_TRANSACTIONS ADD COMMON_STOCK_FL VARCHAR2(1 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_LOT_TRANSACTIONS ADD MRP_OP VARCHAR2(1 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		------------------------ G_SN_TRANSACTIONS --------------------------
		
		BEGIN
			execute immediate 'ALTER TABLE G_SN_TRANSACTIONS ADD INV_ABREV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_SN_TRANSACTIONS ADD RAW_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_SN_TRANSACTIONS ADD SUB_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_SN_TRANSACTIONS ADD COM_STOCK_INV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_SN_TRANSACTIONS ADD COMMON_STOCK_FL VARCHAR2(1 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE G_SN_TRANSACTIONS ADD MRP_OP VARCHAR2(1 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		------------------------ G_HOST_TRANS --------------------------
		
		BEGIN
			execute immediate 'ALTER TABLE G_HOST_TRANS ADD INV_ABBREV VARCHAR2(20 CHAR)';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;