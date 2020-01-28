/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/01/2019
   versions: WEB
      issue: 
       desc: Add additional options to Query Builder
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190630a';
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
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 832;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(832, ''PLAN_NUMBER'', ''SFE_WO_GROUP'', ''number'', ''G_WORK_ORDERS.PLAN_NUMBER'')';
	  end if;
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_FIELD_ID = 832;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES(''SFE_WO'', 832, 55, ''SFE_WO_GROUP'', ''number'', ''planNumberMRU'', null)';
	  end if;
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 833;
	  if (v_rocord_exists = 0) then
      Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(833, ''PLAN_REVISION'', ''SFE_WO_GROUP'', ''number'', ''G_WORK_ORDERS.PLAN_REVISION'')';
	  end if;
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_FIELD_ID = 833;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES(''SFE_WO'', 833, 56, ''SFE_WO_GROUP'', ''number'', ''planRevisionMRU'', null)';	  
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