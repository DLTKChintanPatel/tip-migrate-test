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
	  Execute Immediate
	  'INSERT INTO Q_OP_GROUP (NAME) VALUES(''tcmInOut'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES(302, ''EQUALS'', ''tcmInOut'', ''col = ''''snip'''''', ''choice'', ''T'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES(302, 1, ''IN'', ''IN'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES(302, 2, ''OUT'', ''OUT'')';
	  
	  Execute Immediate
	  'UPDATE Q_FIELD SET DISPLAY_KEY=''DATE_OF_TRANSACTION'' WHERE GROUPING_KEY =''TCM_VIEW_TRANS_INFO_GROUP'' AND DISPLAY_KEY = ''DATE_REVISED''';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(815, ''TRANSACTED_BY'', ''TCM_VIEW_TRANS_INFO_GROUP'', ''text'', ''TCM_TRANSACTION.REVISED_BY'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''TCM_VIEW_TRANS'', 815, 19, ''TCM_VIEW_TRANS_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(816, ''TRANSACTION_TYPE'', ''TCM_VIEW_TRANS_INFO_GROUP'', ''tcmInOut'', ''TCM_TRANSACTION.STATUS_TYPE'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''TCM_VIEW_TRANS'', 816, 20, ''TCM_VIEW_TRANS_INFO_GROUP'')';
	  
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