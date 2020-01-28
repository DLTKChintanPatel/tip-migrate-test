/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/12/2019
   versions: WEB
      issue: 
       desc: Add new query builder entries in Q_TYPE_FIELDS.
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_record_exists number := 0;
BEGIN
  filename := 'o190912a';
  res := update_begin_step(filename, '10.0.0.05');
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
	  
    Select count(*) into v_record_exists from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 822;
    if (v_record_exists = 0) then
    	Execute Immediate 'insert into Q_TYPE_FIELDS  (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) values  (''MANUFAC_PLAN'', 822, 1, ''MANUFACTURING_PLAN_INFO_FIELDS'')';
    end if;
    
    Select count(*) into v_record_exists from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 823;
    if (v_record_exists = 0) then
    	Execute Immediate 'insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) values (''MANUFAC_PLAN'', 823, 2, ''MANUFACTURING_PLAN_INFO_FIELDS'')';
    end if;
    
    Select count(*) into v_record_exists from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 824;
    if (v_record_exists = 0) then
    	Execute Immediate 'insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) values (''MANUFAC_PLAN'', 824, 3, ''MANUFACTURING_PLAN_INFO_FIELDS'')';
    end if;
    
    Select count(*) into v_record_exists from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 825;
    if (v_record_exists = 0) then
    	Execute Immediate 'insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) values (''MANUFAC_PLAN'', 825, 4, ''MANUFACTURING_PLAN_INFO_FIELDS'')';
    end if;
    
    Select count(*) into v_record_exists from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 826;
    if (v_record_exists = 0) then
    	Execute Immediate 'insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) values (''MANUFAC_PLAN'', 826, 5, ''MANUFACTURING_PLAN_INFO_FIELDS'')';
    end if;
    
    Select count(*) into v_record_exists from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 827;
    if (v_record_exists = 0) then
    	Execute Immediate 'insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) values (''MANUFAC_PLAN'', 827, 6, ''MANUFACTURING_PLAN_INFO_FIELDS'')';
    end if;
	  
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