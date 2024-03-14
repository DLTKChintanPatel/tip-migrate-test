/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/12/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified multiple Stg tables
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o200214a';
  res := update_begin_step(filename, '10.0.0.10');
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
		execute immediate 
		'ALTER TABLE STG_ASL MODIFY TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A''';
		execute immediate 
		'UPDATE STG_ASL SET HOST_LAST_IMPORT_DATE = SYSDATE';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_ASL MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_ASL_STATUS MODIFY BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
		
		execute immediate
		'ALTER TABLE STG_ASL_STATUS MODIFY TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A''';
		execute immediate 
		'UPDATE STG_ASL_STATUS SET HOST_LAST_IMPORT_DATE = SYSDATE';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_ASL_STATUS MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;

		execute immediate
		'ALTER TABLE STG_ITEM_MASTER MODIFY TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_PROJECT MODIFY TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_PROJECT MODIFY R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_OPERATION MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_RECEIVER MODIFY TRANS_TYPE DEFAULT ''A''';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_LOT_TRANSACTIONS MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
	  
		execute immediate 
		'UPDATE STG_LOT_TRANSACTIONS SET HOST_LAST_IMPORT_DATE = SYSDATE';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_LOT_TRANSACTIONS MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_SN_TRANSACTIONS MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
		  
		execute immediate 
		'UPDATE STG_SN_TRANSACTIONS SET HOST_LAST_IMPORT_DATE = SYSDATE';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_SN_TRANSACTIONS MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
		  
		execute immediate
		'ALTER TABLE STG_VENDOR MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_VENDOR_SITES MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_PERSONNEL MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_PERSONNEL MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR)';
		execute immediate 
		'UPDATE STG_PERSONNEL SET HOST_LAST_IMPORT_DATE = SYSDATE';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_PERSONNEL MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;

		execute immediate
		'ALTER TABLE STG_PERSONNEL_BUM MODIFY TRANS_TYPE DEFAULT ''A''';
		
		execute immediate 
		'UPDATE STG_RECEIVER_DATES SET HOST_LAST_IMPORT_DATE = SYSDATE';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_RECEIVER_DATES MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
	  
		execute immediate
		'ALTER TABLE STG_RECEIVER_DATES MODIFY SHIPMENT_NUM NUMBER(10,0) DEFAULT 1';
		
		execute immediate
		'ALTER TABLE STG_DEPARTMENT MODIFY TRANS_TYPE DEFAULT ''A''';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_SERIAL_NUM MODIFY TRANS_TYPE DEFAULT ''A'' NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
	  
		execute immediate
		'ALTER TABLE STG_BOM_LOWER MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_BOM_UPPER MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_PO_LINE_ITEM MODIFY TRANS_TYPE DEFAULT ''A''';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_PO_LINE_ITEM MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
		
		execute immediate
		'ALTER TABLE STG_PO_LINE_ITEM_CLAUSE MODIFY TRANS_TYPE DEFAULT ''A''';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_PO_LINE_ITEM_CLAUSE MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;

		execute immediate
		'ALTER TABLE STG_CLAUSE_CODE MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_CLAUSE_CODE MODIFY R_STATUS DEFAULT ''A''';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_CLAUSE_CODE MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;

		execute immediate
		'ALTER TABLE STG_CUSTOMER MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_CUSTOMER_SITES MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_CUSTOMER_SITE_CONTACTS MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_WORK_ORDER MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_WORK_ORDER MODIFY R_STATUS DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_WORK_ORDER MODIFY WORK_ORDER_TYPE DEFAULT ''P''';
		execute immediate
		'ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_WO_PICK_LIST MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_WO_PICK_LIST MODIFY R_STATUS DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate 
		'UPDATE STG_WORK_ORDER_OPERATION_STEPS SET HOST_LAST_IMPORT_DATE = SYSDATE';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
		  
		execute immediate
		'ALTER TABLE STG_ROUTE_CODE MODIFY TRANS_TYPE DEFAULT ''A''';

		execute immediate
		'ALTER TABLE STG_PO_DISTRIBUTIONS MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate
		'ALTER TABLE STG_PO_DISTRIBUTIONS MODIFY R_STATUS DEFAULT ''A''';
		execute immediate 
		'UPDATE STG_PO_DISTRIBUTIONS SET HOST_LAST_IMPORT_DATE = SYSDATE';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_PO_DISTRIBUTIONS MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;
	  
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'HOST_LAST_MODIFIED_DATE'
		  and upper(table_name) = 'STG_PO_DISTRIBUTIONS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_PO_DISTRIBUTIONS ADD HOST_LAST_MODIFIED_DATE DATE'; 
	  end if;

		execute immediate
		'ALTER TABLE STG_LOCATION_CODES MODIFY TRANS_TYPE DEFAULT ''A''';
		
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_LOCATION_CODES MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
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