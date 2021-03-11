/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 06/xx/2020
   versions: 10.0.0.12
   issue: TWJ-233
   desc: ADD BATCH_NUMBER to SFE query builder
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200713a';
  res := update_begin_step(filename, '10.0.0.14');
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

        execute immediate 'ALTER TABLE Q_JOIN MODIFY JOIN_TEXT VARCHAR2(1024 CHAR)';
      
	  BEGIN
		insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (900, 'GROUP_NUMBER', 'SFE_WO_GROUP', 'text', 'SFE_WORK_ORDER_GROUPS.GROUP_NUMBER', 'F');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  
	  BEGIN
		insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 900, 280, 'SFE_WO_GROUP', 'text', null, null);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('SFE_WORK_ORDER_GROUPS', 'SFE_WO', 'JOIN G_WORK_ORDER_OPERATION_STEPS WOS ON G_WORK_ORDERS.WORK_ORDER = WOS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = WOS.BUSINESS_UNIT', 1);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
      
      BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('SFE_WORK_ORDER_GROUPS', 'SFE_WO', 'JOIN SFE_WORK_ORDER_GROUPS ON SFE_WORK_ORDER_GROUPS.SNSN = (SELECT MIN(STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS WOS_B WHERE WOS_B.OPERATION_CODE = WOS_A.OPERATION_CODE AND WOS_B.STEP_ORDER = WOS_A.STEP_ORDER AND WOS_B.STEP_ORDER_SUB = WOS_A.STEP_ORDER_SUB AND WOS_B.BUSINESS_UNIT = WOS_A.BUSINESS_UNIT)', 2);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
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