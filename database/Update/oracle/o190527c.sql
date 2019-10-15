/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/27/2019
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
  filename := 'o190527c';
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
	  'UPDATE Q_FIELD SET DISPLAY_KEY = ''INVENTORY_PART_NUMBER'' WHERE GROUPING_KEY = ''IM_VIEW_ALLOC_INFO_GROUP'' AND DISPLAY_KEY = ''PART_NUMBER'' AND ID = 790';
	  
	  Execute Immediate
	  'UPDATE Q_FIELD SET DISPLAY_KEY = ''WORK_ORDER_PART_NUMBER'', DB_FIELD = ''G_WORK_ORDERS.PART_NUMBER'' WHERE GROUPING_KEY = ''IM_VIEW_ALLOC_INFO_GROUP'' AND DISPLAY_KEY = ''PART_NUMBER'' AND ID = 798';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(808, ''DATE_CURED'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''date'', ''IM_MATERIAL_ALLOCATION.DATE_CURED'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''IM_VIEW_ALLOC'', 808, 21, ''IM_VIEW_ALLOC_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(809, ''CURE_LOGIN_ID'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''text'', ''IM_MATERIAL_ALLOCATION.CURE_LOGIN_ID'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''IM_VIEW_ALLOC'', 809, 22, ''IM_VIEW_ALLOC_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(810, ''OVEN_AUTOCLAVE'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''text'', ''IM_MATERIAL_ALLOCATION.OVEN_AUTOCLAVE'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''IM_VIEW_ALLOC'', 810, 23, ''IM_VIEW_ALLOC_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(811, ''LOCATION_CODE'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''text'', ''TCM_TRANSACTION.LOCATION_CODE'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''IM_VIEW_ALLOC'', 811, 24, ''IM_VIEW_ALLOC_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(812, ''DATE_OF_TRANSACTION'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''date'', ''TCM_TRANSACTION.DATE_REVISED'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''IM_VIEW_ALLOC'', 812, 25, ''IM_VIEW_ALLOC_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(813, ''TRANSACTED_BY'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''text'', ''TCM_TRANSACTION.REVISED_BY'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''IM_VIEW_ALLOC'', 813, 26, ''IM_VIEW_ALLOC_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(814, ''ROOM_TEMP_EXPIRATION'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''date'', ''TCM_TRANSACTION.ROOM_TEMP_EXPIRATION'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''IM_VIEW_ALLOC'', 814, 27, ''IM_VIEW_ALLOC_INFO_GROUP'')';
	  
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