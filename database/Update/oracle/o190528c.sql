/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/28/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add additional items for Query Builder
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190528c';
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
	  Select count(*) into v_rocord_exists from Q_OP_GROUP where NAME = 'tcmInOut';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_OP_GROUP (NAME) VALUES(''tcmInOut'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_OPERATION where ID = 302;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES(302, ''EQUALS'', ''tcmInOut'', ''col = ''''snip'''''', ''choice'', ''T'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_CHOICE where OP_ID = 302 and Q_VALUE = 'IN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES(302, 1, ''IN'', ''IN'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_CHOICE where OP_ID = 302 and Q_VALUE = 'OUT';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES(302, 2, ''OUT'', ''OUT'')';
	  end if;
	  
	  Execute Immediate
	  'UPDATE Q_FIELD SET DISPLAY_KEY=''DATE_OF_TRANSACTION'' WHERE GROUPING_KEY =''TCM_VIEW_TRANS_INFO_GROUP'' AND DISPLAY_KEY = ''DATE_REVISED''';
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 815;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(815, ''TRANSACTED_BY'', ''TCM_VIEW_TRANS_INFO_GROUP'', ''text'', ''TCM_TRANSACTION.REVISED_BY'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_TYPE = 'TCM_VIEW_TRANS' and Q_FIELD_ID = 815;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''TCM_VIEW_TRANS'', 815, 19, ''TCM_VIEW_TRANS_INFO_GROUP'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 816;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(816, ''TRANSACTION_TYPE'', ''TCM_VIEW_TRANS_INFO_GROUP'', ''tcmInOut'', ''TCM_TRANSACTION.STATUS_TYPE'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where Q_TYPE = 'TCM_VIEW_TRANS' and Q_FIELD_ID = 816;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''TCM_VIEW_TRANS'', 816, 20, ''TCM_VIEW_TRANS_INFO_GROUP'')';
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