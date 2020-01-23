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
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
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
      Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MRP_ROUTE_REV'
		  and upper(table_name) = 'Q_SAVED_QUERY';
	  
	  if (v_column_exists = 0) then
		  Execute Immediate 'alter table Q_SAVED_QUERY add MRP_ROUTE_REV varchar2(6 char)';	  
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MRP_ROUTE_REV'
		  and upper(table_name) = 'G_MANUFACTURING_PLAN_AUDIT';
	  
	  if (v_column_exists = 0) then
		  Execute Immediate 'alter table G_MANUFACTURING_PLAN_AUDIT add MRP_ROUTE_REV varchar2(6 char)';	  
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MRP_ROUTE_REV'
		  and upper(table_name) = 'STG_WORK_ORDER';
	  
	  if (v_column_exists = 0) then
		  Execute Immediate 'alter table STG_WORK_ORDER add MRP_ROUTE_REV varchar2(6 char)';	  
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALTERNATE'
		  and upper(table_name) = 'STG_WORK_ORDER';
	  
	  if (v_column_exists = 0) then
		  Execute Immediate 'alter table STG_WORK_ORDER add ALTERNATE varchar2(10 char)';	  
	  end if;

	Execute Immediate
	'insert into Q_FIELD values(885, ''MRP_REVISION'', ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'', ''G_MANUFACTURING_PLAN.MRP_ROUTE_REV'', ''T'')';

	Execute Immediate
	'insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) values(''MANUFAC_PLAN'', 885, 10, ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'')';

	Execute Immediate
	'insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) values(''MANUFAC_PLAN'', 885, 10)';

	Execute Immediate
	'drop index G_ROUTE_CODE001';

	Execute Immediate
	'CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV)';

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