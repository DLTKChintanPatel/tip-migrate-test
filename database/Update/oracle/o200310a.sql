/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Badri
       date: 03/10/2020
   versions: 10.0.0.11
      issue: 
       desc: Add revision to work orders
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o200310a';
  res := update_begin_step(filename, '10.0.0.11');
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
	  -- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
	  DECLARE
	    v_use_new_names NUMBER := 0;
	  BEGIN
	    SELECT COUNT(*) INTO v_use_new_names
	    FROM user_tab_columns
	    WHERE table_name = 'G_WORK_ORDERS' AND column_name = 'AUDIT_TRAIL_REVISION';

	  BEGIN
	    --Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD WORK_ORDER_REVISION NUMBER(10,0) DEFAULT 1';
		Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD WORK_ORDER_REVISION NUMBER(10,0)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  IF v_use_new_names > 0 THEN
	    Execute Immediate
		  'UPDATE G_WORK_ORDERS SET WORK_ORDER_REVISION = AUDIT_TRAIL_REVISION WHERE WORK_ORDER_REVISION IS NULL';
	  ELSE
	    Execute Immediate
		  'UPDATE G_WORK_ORDERS SET WORK_ORDER_REVISION = ROUTE_REV WHERE WORK_ORDER_REVISION IS NULL';
	  END IF;

	  Execute Immediate
		'ALTER TABLE G_WORK_ORDERS MODIFY WORK_ORDER_REVISION NUMBER(10, 0) DEFAULT 1';

	  BEGIN
	    --Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD WORK_ORDER_REVISION NUMBER(10,0) DEFAULT 1 NOT NULL';
		Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD WORK_ORDER_REVISION NUMBER(10,0)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  IF v_use_new_names > 0 THEN
	    Execute Immediate
		  'UPDATE G_WORK_ORDERS_AUDIT SET WORK_ORDER_REVISION = AUDIT_TRAIL_REVISION WHERE WORK_ORDER_REVISION IS NULL';
	  ELSE
	    Execute Immediate
		  'UPDATE G_WORK_ORDERS_AUDIT SET WORK_ORDER_REVISION = ROUTE_REV WHERE WORK_ORDER_REVISION IS NULL';
	  END IF;
	  END;
		
	  BEGIN
		Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY WORK_ORDER_REVISION NUMBER(10, 0) DEFAULT 1 NOT NULL';
	  EXCEPTION
	    WHEN already_not_null THEN
		  NULL;
	  END;	
		
	  BEGIN
	  Execute Immediate		
		'DROP INDEX G_WORK_ORDERS_AUDIT001';
	  EXCEPTION 
	    WHEN object_not_exists THEN
			NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE UNIQUE INDEX G_WORK_ORDERS_AUDIT001 ON G_WORK_ORDERS_AUDIT (WORK_ORDER, BUSINESS_UNIT, WORK_ORDER_REVISION)';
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