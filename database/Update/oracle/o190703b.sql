/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 07/03/2019
   versions: WEB
      issue: 
       desc: Adding Work Center Description to the nc and ca query builder
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190703b';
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
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 834;
	  if (v_rocord_exists = 0) then
		 Execute Immediate
			'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (834, ''WORK_CENTER_DESCRIPTION'', ''NC_INFO_GROUP'', ''text'', ''G_WORK_CENTER.WC_DESC'')';
  	 end if;
	  
	 Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_FIELD_ID = 834;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES (''NC'', 834, 93)';
	  end if;
      
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 835;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (835, ''WORK_CENTER_DESCRIPTION'', ''CA_INFO_GROUP'', ''text'', ''G_WORK_CENTER.WC_DESC'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_FIELD_ID = 835;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES (''CA'', 835, 85)';	  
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