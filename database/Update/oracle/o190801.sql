/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/01/2019
   versions: WEB
      issue: TQ-161
       desc: Add entries in QuickField
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190801a';
  res := update_begin_step(filename, '7.10.10');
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
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''TCM'', 758, 5 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''TCM'' AND Q_FIELD_ID = 758)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''TCM_VIEW_TRANS'', 777, 5 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''TCM_VIEW_TRANS'' AND Q_FIELD_ID = 777)';
	  
	  Execute Immediate
	  'UPDATE Q_FIELD SET DISPLAY_KEY = ''INVENTORY_ITEM_NUMBER'' WHERE ID = 748';
	  
	  Execute Immediate
	  'UPDATE Q_FIELD SET DISPLAY_KEY = ''INVENTORY_ITEM_NUMBER'' WHERE ID = 765';
	  
	  Execute Immediate
	  'UPDATE Q_FIELD SET DISPLAY_KEY = ''INVENTORY_ITEM_NUMBER'' WHERE ID = 784';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) SELECT 845, ''PART_NUMBER'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''text'', ''G_ITEM_MASTER.PART_NUMBER'' FROM DUAL WHERE NOT EXISTS (select 1 from Q_FIELD where ID = 845)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) SELECT ''IM_VIEW_ALLOC'', 845, 28, ''IM_VIEW_ALLOC_INFO_GROUP'' FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''IM_VIEW_ALLOC'' AND Q_FIELD_ID = 845)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''IM_VIEW_ALLOC'', 845, 5 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''IM_VIEW_ALLOC'' AND Q_FIELD_ID = 845)';
	  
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