/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Tanvi
       date: 06/26/2019
   versions: 7.10.9
      issue: 36610, 36611, 36430
       desc: Increase field size for Operation Remarks and Part Revision. Add Step Order Sub to interface tables.  
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190626a';
  res := update_begin_step(filename, '7.10.9');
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
	  Execute Immediate
	  'alter table INT_ROUTE_CODE rename column OPERATION_REMARKS to oldOperation_REMARKS';
	  
	  BEGIN
		Execute Immediate
		'alter table INT_ROUTE_CODE add OPERATION_REMARKS clob';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  Execute Immediate
	  'update INT_ROUTE_CODE set OPERATION_REMARKS = oldOPERATION_REMARKS';
	  
	  BEGIN
		  Execute Immediate 'alter table INT_ROUTE_CODE drop column oldOPERATION_REMARKS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
	  
	  BEGIN
		  Execute Immediate
		  'alter table INT_ROUTE_CODE add STEP_ORDER_SUB number(10,0)';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	    END;
	  
	  Execute Immediate
	  'alter table INT_WORK_ORDER_OPERATION_STEPS rename column OPERATION_REMARKS to oldOperation_REMARKS';
	  BEGIN
		Execute Immediate
		'alter table INT_WORK_ORDER_OPERATION_STEPS add OPERATION_REMARKS clob';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  
	  Execute Immediate
	  'update INT_WORK_ORDER_OPERATION_STEPS set OPERATION_REMARKS = oldOPERATION_REMARKS';
	  
	  BEGIN
		  Execute Immediate 'alter table INT_WORK_ORDER_OPERATION_STEPS drop column oldOPERATION_REMARKS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
	  
	  Execute Immediate
	  'alter table INT_WORK_ORDER_OPERATION_STEPS add STEP_ORDER_SUB number(10,0)';
	  
	  Execute Immediate
	  'alter table INT_SN_BOM_LOWER modify LL_PART_REV varchar2(10 char)';
	  
	  Execute Immediate
	  'alter table INT_SN_BOM_UPPER modify UL_PART_REV varchar2(10 char)';
	  
	  Execute Immediate
	  'alter table INT_SN_CONFIG modify UPPER_REVISION varchar2(10 char)';
	  
	  Execute Immediate
	  'alter table INT_SN_CONFIG modify LOWER_REVISION varchar2(10 char)';
	  
	  Execute Immediate
	  'alter table INT_WO_PICK_LIST modify COMPONENT_REV varchar2(10 char)';
	  
	  Execute Immediate
	  'alter table G_WORK_ORDERS_PICK_LIST modify COMPONENT_REV varchar2(10 char)';
	  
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
