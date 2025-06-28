/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 03/06/2020
   versions: 10.0.0.11
      issue: 39460
       desc: Add fields to query builder q_type_fields
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200306a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

		-- GT MASTER Quick Find
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 543;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 543, 5 );
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 551;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 551, 10);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 552;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 552, 15);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 554;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 554, 20);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 558;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 558, 25);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 560;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 560, 30);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 562;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 562, 35);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 563;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 563, 40);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 564;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 564, 45);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 566;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 566, 'textfind', 'locationFindForm', 50);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 570;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 570, 55);
		END
		
		-- GT PROCESS Quick Find
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 543;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 543, 'text', null, 5 );
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 584;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 584, 'textfind', 'supplierFindForm', 10);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 548;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 548, 'gtCat', null, 15);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 544;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 544, 'text', null, 20);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 570;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 570, 'date', null, 25);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 563;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 563, 'text', null, 30);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 566;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 566, 'textfind', 'locationFindForm', 35);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 562;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 562, 'gtToolFam', null, 40);
		END
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 560;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 560, 'text', null, 45);
		END

		-- Part Number
		select @res = count(1) from q_field where ID = 888;
		if @res = 0 
		BEGIN
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (888, 'PART_NUMBER', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.PART_NUMBER');
		END
		
		select @res = count(1) from q_type_fields where q_type = 'GT_MS' and Q_FIELD_ID = 888;
		if @res = 0 
		BEGIN
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key,q_op_group_name, modal_name) values('GT_MS', 45, 888, 'GT_MASTER_GROUP', 'textfind', 'partNumberFindForm');
		END
		
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 888;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 888, 'textfind', 'partNumberFindForm', 60);
		END
		
		-- Procedure Code
		select @res = count(1) from q_op_group where name = 'commCode';
		if @res = 0 
		BEGIN
			insert into q_op_group (name, query) values ( 'commCode', 'select comm_ref_num as "VAL" from gt_comm_code where business_unit in (:buList) and r_status = ''A'' order by comm_ref_num');
		END
		
		select @res = count(1) from q_operation where id = '312';
		if @res = 0 
		BEGIN
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('312', 'WHICH_IS_BLANK', 'commCode', '(col is null or col = '''')', 'text', 'F');
		END
		select @res = count(1) from q_operation where id = '313';
		if @res = 0 
		BEGIN
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('313', 'TEXT_CONTAINED_IN_LIST', 'commCode', 'col in (snip)', 'choicemulti', 'T');
		END

		
		select @res = count(1) from q_field where ID = 889;
		if @res = 0 
		BEGIN
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (889, 'PROCEDURE_CODE', 'GT_MASTER_GROUP', 'commCode', 'GT_MASTER.COMM_REF_NUM');
		END
		
		select @res = count(1) from q_type_fields where q_type = 'GT_MS' and Q_FIELD_ID = 889;
		if @res = 0 
		BEGIN
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_MS', 46, 889, 'GT_MASTER_GROUP');
		END

		select @res = count(1) from q_type_fields where q_type = 'GT_PR' and Q_FIELD_ID = 889;
		if @res = 0 
		BEGIN
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_PR', 25, 889, 'GT_PROCESS_GROUP');
		END
		
		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 889;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 889, 'commCode', null, 65);
		END
		
		select @res = count(1) from q_type_quickfield where q_type = 'GT_PR' and Q_FIELD_ID = 889;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_PR', 889, 'commCode', null, 50);
		END

		-- Tool Criticality Code
		
		select @res = count(1) from q_op_group where name = 'toolCrit';
		if @res = 0 
		BEGIN
			insert into q_op_group (name, query) values ( 'toolCrit', 'select tool_criticality_code as "VAL" from gt_tool_criticality where business_unit in (:buList) and r_status = ''A'' order by tool_criticality_code');
		END
		
		select @res = count(1) from q_operation where id = '314';
		if @res = 0 
		BEGIN
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('314', 'WHICH_IS_BLANK', 'toolCrit', '(col is null or col = '''')', 'text', 'F');
		END
		select @res = count(1) from q_operation where id = '315';
		if @res = 0 
		BEGIN
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('315', 'TEXT_CONTAINED_IN_LIST', 'toolCrit', 'col in (snip)', 'choicemulti', 'T');
		END

		select @res = count(1) from q_field where ID = 890;
		if @res = 0 
		BEGIN
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (890, 'TOOL_CRITICALITY_CODE', 'GT_MASTER_GROUP', 'toolCrit', 'GT_MASTER.TOOL_CRITICALITY_CODE');
		END

		select @res = count(1) from q_type_fields where q_type = 'GT_MS' and Q_FIELD_ID = 890;
		if @res = 0 
		BEGIN
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_MS', 47, 890, 'GT_MASTER_GROUP');
		END

		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 890;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 890, 'toolCrit', null, 70);
		END
		

		-- Tool Limitaion Code
		select @res = count(1) from q_op_group where name = 'toolLimit';
		if @res = 0 
		BEGIN
			insert into q_op_group (name, query) values ( 'toolLimit', 'select tool_limitation_code as "VAL" from gt_tool_limitations where business_unit in (:buList) and r_status = ''A'' order by tool_limitation_code');
		END

		select @res = count(1) from q_operation where id = '316';
		if @res = 0 
		BEGIN
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('316', 'WHICH_IS_BLANK', 'toolLimit', '(col is null or col = '''')', 'text', 'F');
		END
		select @res = count(1) from q_operation where id = '317';
		if @res = 0 
		BEGIN
			insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('317', 'TEXT_CONTAINED_IN_LIST', 'toolLimit', 'col in (snip)', 'choicemulti', 'T');
		END
		
		select @res = count(1) from q_field where ID = 891;
		if @res = 0 
		BEGIN
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (891, 'TOOL_LIMITATION_CODE', 'GT_MASTER_GROUP', 'toolLimit', 'GT_MASTER.TOOL_LIMITATION_CODE');
		END

		select @res = count(1) from q_type_fields where q_type = 'GT_MS' and Q_FIELD_ID = 891;
		if @res = 0 
		BEGIN
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_MS', 48, 891, 'GT_MASTER_GROUP');
		END

		select @res = count(1) from q_type_quickfield where q_type = 'GT_MS' and Q_FIELD_ID = 891;
		if @res = 0 
		BEGIN
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_MS', 891, 'toolLimit', null, 75);
		END
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

