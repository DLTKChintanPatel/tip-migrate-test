/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/16/2019
    versions: WEB
      issue: 
       desc: Update G_ROUTE_OPERATION_STEPS001 constraint
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_sql LONG;
  index_not_exists exception;
  pragma exception_init(index_not_exists, -01418);
BEGIN
  filename := 'o191016f';
  res := update_begin_step(filename, '10.0.0.06');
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

    begin
      v_sql := 'DROP INDEX G_ROUTE_OPERATION_STEPS001';
      execute immediate v_sql;
    exception
      WHEN index_not_exists THEN
        NULL;
    end;
	  
	  Execute Immediate
	  'CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 
		ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE,ROUTE_REV,ROUTE_NUMBER,STEP_ORDER,STEP_ORDER_SUB,ROUTING_SEQUENCE_ID,HOST_ITEMID,BUSINESS_UNIT,PLAN_NUMBER,PLAN_REVISION)';
	  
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


