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
  v_rocord_exists number := 0;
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
		Select count(*) into v_rocord_exists from q_field where ID = 842;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (842, ''SERIALIZED_RECEIPT'', ''RI_INFO_GROUP'', ''tfOnly'', ''RI_RECORD.IS_SERIALIZED'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 843;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (843, ''SOURCE_INSPECTION'', ''RI_INFO_GROUP'', ''number'', ''RI_RECORD.SRCSN'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 844;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (844, ''CURRENT_OPERATION'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.CURRENT_OPERATION'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 869;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (869, ''CURRENT_OPERATION_DESCRIPTION'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.CURRENT_OPER_DESC'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 846;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (846, ''RECEIPT_LINE'', ''RI_INFO_GROUP'', ''number'', ''RI_RECORD.RECEIPT_LINE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 847;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (847, ''HAS_INSPECTORS_REMARK_ATTACHMENT'', ''RI_INFO_GROUP'', ''tfOnly'', ''RI_RECORD.HAS_INSPECTOR_ATTACH'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 848;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (848, ''AUTOMATED_RECEIVER'', ''RI_INFO_GROUP'', ''tfOnly'', ''RI_RECORD.AUTO_RECEIVER'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 849;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (849, ''REINSPECTION'', ''RI_INFO_GROUP'', ''tfOnly'', ''RI_RECORD.REINSPECT'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 850;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (850, ''LOCATION_CODE'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.LOCATION'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 851;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (851, ''PROGRAM_CODE'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.PROGRAM_CODE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 852;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (852, ''WAREHOUSE'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.WAREHOUSE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 853;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (853, ''COUNTRY'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.COUNTRY'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 854;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (854, ''COUNTRY_OF_MELT'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.COUNTRY_OF_MELT'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 855;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (855, ''HOST_ORGANIZATION'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.HOST_ORGANIZATION'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 856;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (856, ''HOST_ORDER_NUMBER'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.HOST_ORDER_NUMBER'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 857;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (857, ''DATE_CREATED'', ''RI_INFO_GROUP'', ''date'', ''RI_RECORD.DATE_CREATED'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 858;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (858, ''CLAUSE_ID'', ''RI_INFO_GROUP'', ''inspOrigin'', ''RI_PO_LINE_ITEM_CLAUSE.CLAUSE_CODE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 859;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (859, ''TRACEABLE_MFG'', ''RI_INFO_GROUP'', ''text'', ''RI_TRANSACT.MANUFACTURER'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 860;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (860, ''SYSTEM_LOT'', ''RI_INFO_GROUP'', ''text'', ''RI_TRANSACT.SYSTEM_LOT'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 861;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (861, ''MANUFACTURER_PROCESS_REF'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.MFG_PROCESS_REF'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 862;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (862, ''INSPECTION_ORIGIN'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.INSP_ORIGIN'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 863;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (863, ''LOT_CODE'', ''RI_INFO_GROUP'', ''text'', ''SHAND_LOT_CODE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 864;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (864, ''DATE_CODE'', ''RI_INFO_GROUP'', ''text'', ''SHAND_DATE_CODE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 865;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (865, ''HEAT_CODE'', ''RI_INFO_GROUP'', ''text'', ''SHAND_HEAT_CODE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 866;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (866, ''TRACE_CODE'', ''RI_INFO_GROUP'', ''text'', ''SHAND_TRACE_CODE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 867;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (867, ''MANUFACTURER_CAGE_CODE'', ''RI_INFO_GROUP'', ''text'', ''RI_RECORD.MFG_CAGE_CODE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_field where ID = 868;
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (868, ''INSPECTION_STATUS'', ''RI_INFO_GROUP'', ''inspStatus'', ''RI_RECORD.INSP_STATUS'')';
		end if;
		
		Execute Immediate
		'update q_field set DISPLAY_KEY = ''PART_DESCRIPTION'' where id = 369';
		
		Execute Immediate
		'update q_choice set op_id = ''299'' where op_id = ''298'' and q_value in (''A'', ''I'')';
		
		Select count(*) into v_rocord_exists from q_op_group where name = 'inspOrigin';
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_op_group (name) values (''inspOrigin'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_op_group where name = 'inspStatus';
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_op_group (name) values (''inspStatus'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_operation where ID = '303';
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''303'', ''TEXT_CONTAINED_IN_LIST'', ''inspOrigin'', ''col in (snip)'', ''choicemulti'', ''T'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_operation where ID = '304';
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''304'', ''TEXT_CONTAINED_IN_LIST'', ''inspStatus'', ''col in (snip)'', ''choicemulti'', ''T'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_choice where (op_id = 303 AND q_value='I');
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_choice (op_id, q_order, q_value, display_key) values (''303'', 1, ''I'', ''INTERNAL'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_choice where (op_id = 303 AND q_value='R');
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_choice (op_id, q_order, q_value, display_key) values (''303'', 2, ''R'', ''RECEIVER'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_choice where (op_id = 303 AND q_value='S');
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_choice (op_id, q_order, q_value, display_key) values (''303'', 3, ''S'', ''SOURCE'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_choice where (op_id = 304 AND q_value='W');
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_choice (op_id, q_order, q_value, display_key) values (''304'', 1, ''W'', ''WAITING'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_choice where (op_id = 304 AND q_value='S');
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_choice (op_id, q_order, q_value, display_key) values (''304'', 2, ''S'', ''STARTED'')';
		end if;
		
		Select count(*) into v_rocord_exists from q_choice where (op_id = 304 AND q_value='C');
		if (v_rocord_exists = 0) then
			Execute Immediate
			'insert into q_choice (op_id, q_order, q_value, display_key) values (''304'', 3, ''C'', ''COMPLETED'')';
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