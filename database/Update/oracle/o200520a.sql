/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
   mods by: Enosis
   date: 05/20/2020
   versions: 10.0.0.12
   issue: 41192
   desc: Change length from 10 to 16 for PRODUCT_GROUP column for multiple tables 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200520a';
  res := update_begin_step(filename, '10.0.0.12');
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
          Execute Immediate 'ALTER TABLE G_WORK_ORDERS MODIFY PRODUCT_GROUP VARCHAR2(16 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		
		BEGIN
          Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY PRODUCT_GROUP VARCHAR2(16 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		
--		BEGIN
--          Execute Immediate 'ALTER TABLE INT_WORK_ORDER MODIFY PRODUCT_GROUP VARCHAR2(16 CHAR)';
--        EXCEPTION
--          WHEN column_not_exists THEN
--            NULL;
--        END;
		
		
		BEGIN
          Execute Immediate 'ALTER TABLE STG_WORK_ORDER MODIFY PRODUCT_GROUP VARCHAR2(16 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		
		BEGIN
          Execute Immediate 'ALTER TABLE DM_DOCUMENT MODIFY PRODUCT_GROUP VARCHAR2(16 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		
		BEGIN
          Execute Immediate 'ALTER TABLE DM_DOCUMENT_HIST MODIFY PRODUCT_GROUP VARCHAR2(16 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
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