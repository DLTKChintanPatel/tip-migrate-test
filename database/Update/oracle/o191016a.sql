/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/10/2019
   versions: WEB
      issue: TQ-1183
       desc: Add new query field for SFE Work Order
 New Fields: PRIORITY	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o191016a';
  res := update_begin_step(filename, '10.0.0.06');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));

    Select count(*) into v_rocord_exists from Q_FIELD where ID = 872;
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'INSERT INTO Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD,FORCE_UPPER) VALUES (872,''PRIORITY'',''SFE_WO_GROUP'',''SFEpriority'',''SFE_PRIORITY.PRIORITY'',''T'')';
	  end if;

    Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_TYPE = 'SFE_WO' and Q_FIELD_ID = 872;
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME) VALUES (''SFE_WO'',872,251,''SFE_WO_GROUP'',''SFEpriority'')';	  
	  end if;

    Select count(*) into v_rocord_exists from Q_OP_GROUP where NAME = 'SFEpriority';
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'INSERT INTO Q_OP_GROUP (NAME,QUERY) VALUES (''SFEpriority'',''SELECT PRIORITY as "VAL" FROM SFE_WORK_ORDER_PRIORITY where business_unit in (:buList) and r_status = ''''A'''' ORDER BY PRIORITY_SEQUENCE'')';
	  end if;

    Select count(*) into v_rocord_exists from Q_OPERATION where ID = '306';
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'INSERT INTO Q_OPERATION (ID,DISPLAY_KEY,Q_OP_GROUP_NAME,TEMPLATE,VALUE_TYPE,VALUE_ALLOWED) VALUES (''306'',''WHICH_IS_BLANK'',''SFEpriority'',''(col is null or col = '''')'',''text'',''F'')';		
	  end if;

    Select count(*) into v_rocord_exists from Q_OPERATION where ID = '307';
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'INSERT INTO Q_OPERATION (ID,DISPLAY_KEY,Q_OP_GROUP_NAME,TEMPLATE,VALUE_TYPE,VALUE_ALLOWED) VALUES (''307'',''EQUALS'',''SFEpriority'',''col = ''''snip'''''',''choice'',''T'')';
	  end if;
    
    update_end_step(filename);
      commit;
    end;
  End If;	 
END;
/
Exit;