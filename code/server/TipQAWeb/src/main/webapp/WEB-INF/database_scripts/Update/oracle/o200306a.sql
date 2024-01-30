/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 03/06/2020
   versions: 10.0.0.11
      issue: 39460
       desc: Add fields to query builder, add fields for GT quickfinds
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200306a';
  res := update_begin_step(filename, '10.0.0.11');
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
	  
		-- GT MASTER Quick Find
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 543;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 543, 5 );
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 551;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 551, 10);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 552;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 552, 15);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 554;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 554, 20);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 558;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 558, 25);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 560;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 560, 30);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 562;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 562, 35);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 563;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 563, 40);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 564;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 564, 45);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 566;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 566, 'textfind', 'locationFindForm', 50);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 570;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 570, 55);
		end if;
		
		-- GT PROCESS Quick Find
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 543;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 543, 'text', null, 5 );
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 584;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 584, 'textfind', 'supplierFindForm', 10);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 548;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 548, 'gtCat', null, 15);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 544;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 544, 'text', null, 20);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 570;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 570, 'date', null, 25);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 563;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 563, 'text', null, 30);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 566;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 566, 'textfind', 'locationFindForm', 35);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 562;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 562, 'gtToolFam', null, 40);
		end if;
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 560;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 560, 'text', null, 45);
		end if;

		-- Part Number
		select count(1) into res from q_field where ID = 888;
		if res = 0 then
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (888, 'PART_NUMBER', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.PART_NUMBER');
		end if;
		
		select count(1) into res from q_type_fields where q_type = 'GT_MS' and Q_FIELD_ID = 888;
		if res = 0 then
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key,q_op_group_name, modal_name) values('GT_MS', 45, 888, 'GT_MASTER_GROUP', 'textfind', 'partNumberFindForm');
		end if;
		
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 888;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 888, 'textfind', 'partNumberFindForm', 60);
		end if;
		
		-- Procedure Code
		select count(1) into res from q_op_group where name = 'commCode';
		if res = 0 then
			insert into q_op_group (name, query) values ( 'commCode', 'select comm_ref_num as "VAL" from gt_comm_code where business_unit in (:buList) and r_status = ''A'' order by comm_ref_num');
		end if;
		
		select count(1) into res from q_operation where id = '312';
		if res = 0 then
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('312', 'WHICH_IS_BLANK', 'commCode', '(col is null or col = '''')', 'text', 'F');
		end if;
		select count(1) into res from q_operation where id = '313';
		if res = 0 then
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('313', 'TEXT_CONTAINED_IN_LIST', 'commCode', 'col in (snip)', 'choicemulti', 'T');
		end if;

		
		select count(1) into res from q_field where ID = 889;
		if res = 0 then
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (889, 'PROCEDURE_CODE', 'GT_MASTER_GROUP', 'commCode', 'GT_MASTER.COMM_REF_NUM');
		end if;
		
		select count(1) into res from q_type_fields where q_type = 'GT_MS' and Q_FIELD_ID = 889;
		if res = 0 then
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_MS', 46, 889, 'GT_MASTER_GROUP');
		end if;

		select count(1) into res from q_type_fields where q_type = 'GT_PR' and Q_FIELD_ID = 889;
		if res = 0 then
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_PR', 25, 889, 'GT_PROCESS_GROUP');
		end if;
		
		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 889;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 889, 'commCode', null, 65);
		end if;
		
		select count(1) into res from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 889;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 889, 'commCode', null, 50);
		end if;

		-- Tool Criticality Code
		
		select count(1) into res from q_op_group where name = 'toolCrit';
		if res = 0 then
			insert into q_op_group (name, query) values ( 'toolCrit', 'select tool_criticality_code as "VAL" from gt_tool_criticality where business_unit in (:buList) and r_status = ''A'' order by tool_criticality_code');
		end if;
		
		select count(1) into res from q_operation where id = '314';
		if res = 0 then
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('314', 'WHICH_IS_BLANK', 'toolCrit', '(col is null or col = '''')', 'text', 'F');
		end if;
		select count(1) into res from q_operation where id = '315';
		if res = 0 then
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('315', 'TEXT_CONTAINED_IN_LIST', 'toolCrit', 'col in (snip)', 'choicemulti', 'T');
		end if;

		select count(1) into res from q_field where ID = 890;
		if res = 0 then
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (890, 'TOOL_CRITICALITY_CODE', 'GT_MASTER_GROUP', 'toolCrit', 'GT_MASTER.TOOL_CRITICALITY_CODE');
		end if;

		select count(1) into res from q_type_fields where q_type = 'GT_MS' and Q_FIELD_ID = 890;
		if res = 0 then
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_MS', 47, 890, 'GT_MASTER_GROUP');
		end if;

		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 890;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 890, 'toolCrit', null, 70);
		end if;
		

		-- Tool Limitaion Code
		select count(1) into res from q_op_group where name = 'toolLimit';
		if res = 0 then
			insert into q_op_group (name, query) values ( 'toolLimit', 'select tool_limitation_code as "VAL" from gt_tool_limitations where business_unit in (:buList) and r_status = ''A'' order by tool_limitation_code');
		end if;

		select count(1) into res from q_operation where id = '316';
		if res = 0 then
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('316', 'WHICH_IS_BLANK', 'toolLimit', '(col is null or col = '''')', 'text', 'F');
		end if;
		select count(1) into res from q_operation where id = '317';
		if res = 0 then
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('317', 'TEXT_CONTAINED_IN_LIST', 'toolLimit', 'col in (snip)', 'choicemulti', 'T');
		end if;
		
		select count(1) into res from q_field where ID = 891;
		if res = 0 then
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (891, 'TOOL_LIMITATION_CODE', 'GT_MASTER_GROUP', 'toolLimit', 'GT_MASTER.TOOL_LIMITATION_CODE');
		end if;

		select count(1) into res from q_type_fields where q_type = 'GT_MS' and Q_FIELD_ID = 891;
		if res = 0 then
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_MS', 48, 891, 'GT_MASTER_GROUP');
		end if;

		select count(1) into res from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 891;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 891, 'toolLimit', null, 75);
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