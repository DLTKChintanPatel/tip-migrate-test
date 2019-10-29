/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190816a';
  res := update_begin_step(filename, '7.10.11');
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
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (842, ''SERIALIZED_RECEIPT'', ''RI_INFO_GROUP'', ''tfOnly'', ''RI_RECORD.IS_SERIALIZED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (843, ''SOURCE_INSPECTION'', ''RI_INFO_GROUP'', ''number'', ''RI_RECORD.SRCSN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (844, ''CURRENT_OPERATION'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.CURRENT_OPERATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (869, ''CURRENT_OPERATION_DESCRIPTION'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.CURRENT_OPER_DESC'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (846, ''RECEIPT_LINE'', ''RI_INFO_GROUP'', ''number'', ''RI_RECORD.RECEIPT_LINE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (847, ''HAS_INSPECTORS_REMARK_ATTACHMENT'', ''RI_INFO_GROUP'', ''tfOnly'', ''RI_RECORD.HAS_INSPECTOR_ATTACH'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (848, ''AUTOMATED_RECEIVER'', ''RI_INFO_GROUP'', ''tfOnly'', ''RI_RECORD.AUTO_RECEIVER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (849, ''REINSPECTION'', ''RI_INFO_GROUP'', ''tfOnly'', ''RI_RECORD.REINSPECT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (850, ''LOCATION_CODE'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.LOCATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (851, ''PROGRAM_CODE'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.PROGRAM_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (852, ''WAREHOUSE'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.WAREHOUSE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (853, ''COUNTRY'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.COUNTRY'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (854, ''COUNTRY_OF_MELT'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.COUNTRY_OF_MELT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (855, ''HOST_ORGANIZATION'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.HOST_ORGANIZATION'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (856, ''HOST_ORDER_NUMBER'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.HOST_ORDER_NUMBER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (857, ''DATE_CREATED'', ''RI_INFO_GROUP'', ''date'', ''RI_RECORD.DATE_CREATED'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (858, ''CLAUSE_ID'', ''RI_INFO_GROUP'', ''inspOrigin'', 
		''RI_PO_LINE_ITEM_CLAUSE.CLAUSE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (859, ''TRACEABLE_MFG'', ''RI_INFO_GROUP'', ''text'', ''RI_TRANSACT.MANUFACTURER'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (860, ''SYSTEM_LOT'', ''RI_INFO_GROUP'', ''text'', ''RI_TRANSACT.SYSTEM_LOT'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (861, ''MANUFACTURER_PROCESS_REF'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.MFG_PROCESS_REF'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (862, ''INSPECTION_ORIGIN'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.INSP_ORIGIN'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (863, ''LOT_CODE'', ''RI_INFO_GROUP'', ''text'', ''SHAND_LOT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (864, ''DATE_CODE'', ''RI_INFO_GROUP'', ''text'', ''SHAND_DATE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (865, ''HEAT_CODE'', ''RI_INFO_GROUP'', ''text'', ''SHAND_HEAT_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (866, ''TRACE_CODE'', ''RI_INFO_GROUP'', ''text'', ''SHAND_TRACE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (867, ''MANUFACTURER_CAGE_CODE'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.MFG_CAGE_CODE'')';

		Execute Immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (868, ''INSPECTION_STATUS'', ''RI_INFO_GROUP'', ''inspStatus'', ''RI_RECORD.INSP_STATUS'')';

		Execute Immediate
		'update q_field set DISPLAY_KEY = ''PART_DESCRIPTION'' where id = 369';

		Execute Immediate
		'update q_choice set op_id = ''299'' where op_id = ''298'' and q_value in (''A'', ''I'')';

		Execute Immediate
		'insert into q_op_group (name) values (''inspOrigin'')';

		Execute Immediate
		'insert into q_op_group (name) values (''inspStatus'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''303'', ''TEXT_CONTAINED_IN_LIST'', ''inspOrigin'', ''col in (snip)'', ''choicemulti'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''304'', ''TEXT_CONTAINED_IN_LIST'', ''inspStatus'', ''col in (snip)'', ''choicemulti'', ''T'')';
			
		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''303'', 1, ''I'', ''INTERNAL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''303'', 2, ''R'', ''RECEIVER'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''303'', 3, ''S'', ''SOURCE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''304'', 1, ''W'', ''WAITING'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''304'', 2, ''S'', ''STARTED'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''304'', 3, ''C'', ''COMPLETED'')';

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