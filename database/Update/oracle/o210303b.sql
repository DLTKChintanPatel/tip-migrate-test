/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 03/03/2021
   versions: 10.0.0.16
      issue: TWJ-3843
       desc: Adding query builder fields for Data Segment Export listing
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  q_fiield_id NUMBER;
  q_op_id NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210303b';
  res := update_begin_step(filename, '10.0.0.16');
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

      q_fiield_id := 1007;

      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'WORK_ORDER', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.WORK_ORDER', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 1, 'textfind', 'workOrderFindForm');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'PART_NUMBER', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.PART_NUMBER', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 2, 'textfind', 'partNumberFindForm');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'PART_REVISION', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.PART_REV', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 3, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;

	  -- Conditional logic for renamed column: MRP_ROUTE_REV → ROUTING_REVISION
	  DECLARE
	    v_use_new_names NUMBER := 0;
	    v_db_field VARCHAR2(100);
	  BEGIN
	    SELECT COUNT(*) INTO v_use_new_names
	    FROM user_tab_columns
	    WHERE table_name = 'G_WORK_ORDERS' AND column_name = 'ROUTING_REVISION';

	    IF v_use_new_names > 0 THEN
	      v_db_field := 'G_WORK_ORDERS.ROUTING_REVISION';
	    ELSE
	      v_db_field := 'G_WORK_ORDERS.MRP_ROUTE_REV';
	    END IF;

	    BEGIN
	      Execute Immediate
	      'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	       VALUES (' || q_fiield_id || ', ''MRP_REVISION'', ''SFE_DS_EXP_GRP'', ''text'', ''' || v_db_field || ''', ''T'')';
	    EXCEPTION
	      WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	    END;
	  END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 4, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'ALTERNATE', 'SFE_DS_EXP_GRP', 'text', 'G_WORK_ORDERS.ALTERNATE', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 5, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'STEP_ORDER', 'SFE_DS_EXP_GRP', 'number', 'SN_TRANS_HIST.STEP_ORDER', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
       INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 6, 'number');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'STEP_ORDER_DESCRIPTION', 'SFE_DS_EXP_GRP', 'text', 'G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 7, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'SUB_STEP_ORDER', 'SFE_DS_EXP_GRP', 'number', 'SN_TRANS_HIST.STEP_ORDER_SUB', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
       INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 8, 'number');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'OPERATION_CODE', 'SFE_DS_EXP_GRP', 'text', 'G_OPERATION.OPERATION_CODE', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
       INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 9, 'textfind', 'operationFindForm');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'OPERATION_CODE_DESCRIPTION', 'SFE_DS_EXP_GRP', 'text', 'G_OPERATION.OPERATION_DESC', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 10, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'TRANSACTION_SN', 'SFE_DS_EXP_GRP', 'number', 'SN_CUSTOM_DATA.SN_TRANS_HIST_SNSN', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 11, 'number');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'SERIAL_NUMBER', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.SERIALNUM', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 12, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'LOT_CODE', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.LOT_CODE', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 13, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'OPERATOR', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.OPERATOR', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 14, 'textfind', 'loginIdFindForm');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'DATE_OPERATION', 'SFE_DS_EXP_GRP', 'date', 'SN_TRANS_HIST.OPDATETIME', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 15, 'date');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'WORK_SHIFT', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.WORK_SHIFT', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 16, 'textfind', 'workShiftFindForm');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'DEVICE_ID', 'SFE_DS_EXP_GRP', 'text', 'G_UI_ELEMENTS.MACHINE_DATA_DEVICE_ID', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 17, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'SEGMENT_NAME', 'SFE_DS_EXP_GRP', 'text', 'G_UI_ELEMENTS.LABEL', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 18, 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'DATA_SEGMENT_ASSET_NUMBER', 'SFE_DS_EXP_GRP', 'text', 'SN_ASSET_CUSTOM_DATA.DUMMY_ASSET_NUM_FIELD', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 19, 'textfind', 'assetNumberFindForm');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'DATA_SEGMENT_ASSET_FAMILY', 'SFE_DS_EXP_GRP', 'text', 'SN_ASSET_CUSTOM_DATA.DUMMY_ASSET_FAMILY_FIELD', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 20, 'textfind', 'assetFamilyFindForm');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (q_fiield_id, 'SEGMENT_TYPE', 'SFE_DS_EXP_GRP', 'segmentType', 'G_UI_ELEMENTS.ELEMENT_TYPE', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', q_fiield_id, 21, 'segmentType');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      q_fiield_id := q_fiield_id + 1;
	  
	  BEGIN
       INSERT INTO Q_OP_GROUP (NAME)
		VALUES ('segmentType');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      q_op_id := 335;

      BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		VALUES (q_op_id, 'TEXT_CONTAINED_IN_LIST', 'segmentType', 'col in (snip)', 'choicemulti', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 1, 'checkbox', 'CHECK_BOX');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
	  
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 2, 'date', 'DATE');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
       INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 3, 'datetimewithstamp', 'DATE_AND_TIME');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
	  
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 4, 'input', 'TEXT_FIELD');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 5, 'number', 'NUMERIC_FIELD');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 6, 'textarea', 'TEXT_BOX');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 7, 'attachmentbarWithTextarea', 'TEXT_BOX_WITH_ATTACHMENT');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 8, 'dropdown', 'DROPDOWN_SELECT');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 9, 'timeControlled', 'TIME_CONTROLLED');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 10, 'sectionHeader', 'SECTION_HEADER');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 11, 'radiogroup', 'RADIO_SELECT');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 12, 'timeLapseEvent', 'TIME_LAPSE_EVENT');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 13, 'spcDataEntry', 'SPC_DATA_ENTRY');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 14, 'customDataCalculation', 'CUSTOM_DATA_CALCULATION');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 15, 'recordAsset', 'RECORD_ASSET_NUMBER_FAMILY');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (q_op_id, 16, 'receiverInterface', 'RECEIVER_INTERFACE');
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