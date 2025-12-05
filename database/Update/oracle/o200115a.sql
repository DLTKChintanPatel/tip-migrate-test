/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Munish
       date: 01/14/2020
    versions: 10.0.0.09
      issue: 38817
       desc: Add MRP_ROUTE_REV to the G_MANUFACTURING_PLAN table and making Routing to be host version specific.
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200115a';
  res := update_begin_step(filename, '10.0.0.09');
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
	  -- Conditional logic for renamed columns: ROUTE_REV → AUDIT_TRAIL_REVISION, MRP_ROUTE_REV → ROUTING_REVISION
	  DECLARE
	    v_use_new_names NUMBER := 0;
	    v_col_count NUMBER := 0;
	    v_db_field_value VARCHAR2(100);
	  BEGIN
	    SELECT COUNT(*) INTO v_use_new_names
	    FROM user_tab_columns
	    WHERE table_name = 'G_ROUTE_CODE' AND column_name = 'ROUTING_REVISION';

	    IF v_use_new_names > 0 THEN
	      v_db_field_value := 'G_MANUFACTURING_PLAN.ROUTING_REVISION';
	    ELSE
	      v_db_field_value := 'G_MANUFACTURING_PLAN.MRP_ROUTE_REV';
	    END IF;

	    -- Add columns only if neither old nor new name exists
	    SELECT COUNT(*) INTO v_col_count
	    FROM user_tab_columns
	    WHERE table_name = 'G_MANUFACTURING_PLAN'
	      AND (column_name = 'MRP_ROUTE_REV' OR column_name = 'ROUTING_REVISION');
	    IF v_col_count = 0 THEN
	      Execute Immediate
	      'alter table G_MANUFACTURING_PLAN add MRP_ROUTE_REV varchar2(6 char)';
	    END IF;

	    SELECT COUNT(*) INTO v_col_count
	    FROM user_tab_columns
	    WHERE table_name = 'G_MANUFACTURING_PLAN_AUDIT'
	      AND (column_name = 'MRP_ROUTE_REV' OR column_name = 'ROUTING_REVISION');
	    IF v_col_count = 0 THEN
	      Execute Immediate
	      'alter table G_MANUFACTURING_PLAN_AUDIT add MRP_ROUTE_REV varchar2(6 char)';
	    END IF;

	    SELECT COUNT(*) INTO v_col_count
	    FROM user_tab_columns
	    WHERE table_name = 'STG_WORK_ORDER'
	      AND (column_name = 'MRP_ROUTE_REV' OR column_name = 'ROUTING_REVISION');
	    IF v_col_count = 0 THEN
	      Execute Immediate
	      'alter table STG_WORK_ORDER add MRP_ROUTE_REV varchar2(6 char)';
	    END IF;

	    SELECT COUNT(*) INTO v_col_count
	    FROM user_tab_columns
	    WHERE table_name = 'STG_WORK_ORDER' AND column_name = 'ALTERNATE';
	    IF v_col_count = 0 THEN
	      Execute Immediate
	      'alter table STG_WORK_ORDER add ALTERNATE varchar2(10 char)';
	    END IF;

	    Execute Immediate
	    'insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values(885, ''MRP_REVISION'', ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'', ''' || v_db_field_value || ''', ''T'')';

	    Execute Immediate
	    'insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) values(''MANUFAC_PLAN'', 885, 10, ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'')';

	    Execute Immediate
	    'insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) values(''MANUFAC_PLAN'', 885, 10)';

	    Execute Immediate
	    'drop index G_ROUTE_CODE001';

	    IF v_use_new_names > 0 THEN
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, AUDIT_TRAIL_REVISION, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ROUTING_REVISION)';
	    ELSE
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV)';
	    END IF;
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