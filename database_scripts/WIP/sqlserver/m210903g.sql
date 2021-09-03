/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/03/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: Update query builder items for RSK module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @qOpId int
select @filename = 'm210903g' -- Change this later

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

		delete from Q_FIELD where ID in (1216, 1227, 1228, 1230, 1231);
		
		delete from Q_TYPE_FIELDS where Q_FIELD_ID in (1216, 1219, 1220, 1227, 1228, 1230, 1231);

		delete from Q_TYPE_QUICKFIELD where Q_FIELD_ID in (1216, 1227, 1228, 1230, 1231, 1211, 1289);

		update Q_TYPE_FIELDS set Q_OP_GROUP_NAME = 'text' where Q_FIELD_ID = 1257 and Q_TYPE = 'RSK';

		update Q_FIELD set DISPLAY_KEY = 'RISK', GROUPING_KEY = 'RSK_TASK_GROUP', DB_FIELD = 'RSK_TASK_PLAN.RISK' where ID = 1229;

		update Q_FIELD set DISPLAY_KEY = 'POTENTIAL_AREA_OF_IMPACT', GROUPING_KEY = 'RSK_TASK_GROUP', DB_FIELD = 'RSK_TASK_PLAN.PT_AREAS_OF_IMP', Q_OP_GROUP_NAME = 'ptAreasOfImp' where ID = 1239;

		update Q_FIELD set DISPLAY_KEY = 'OWNER', GROUPING_KEY = 'RSK_TASK_GROUP', DB_FIELD = 'RSK_TASK_PLAN.OWNER' where ID = 1234;

		update Q_FIELD set DISPLAY_KEY = 'TASK_RISK', GROUPING_KEY = 'RSK_TASK_GROUP', DB_FIELD = 'RSK_TASK_PLAN.RISK' where ID = 1246;

		update Q_FIELD set DISPLAY_KEY = 'LAST_ESCALATION_ID', GROUPING_KEY = 'RSK_TASK_GROUP', DB_FIELD = 'RSK_TASK_PLAN.LAST_ESC_DATE', Q_OP_GROUP_NAME = 'date' where ID = 1225;

		update Q_FIELD set DISPLAY_KEY = 'CA_STATUS', GROUPING_KEY = 'RSK_RECOMMEND_GROUP', DB_FIELD = 'CORRECT.CA_STATUS', Q_OP_GROUP_NAME = 'CAstatus' where ID = 1226;

		update Q_FIELD set DISPLAY_KEY = 'DATE_EXTENDED', GROUPING_KEY = 'RSK_PROCESSING_GROUP', DB_FIELD = 'RSK_RECORD.RSK_EXTENSION', Q_OP_GROUP_NAME = 'date' where ID = 1210;

		update Q_FIELD set DISPLAY_KEY = 'APPROVAL_STATUS', GROUPING_KEY = 'RSK_APPR_GROUP', DB_FIELD = 'RSK_APPR.APPROVAL_STATUS', Q_OP_GROUP_NAME = 'docApprStat' where ID = 1257;

		update Q_TYPE_FIELDS set Q_ORDER = 39, GROUPING_KEY = 'RSK_APPR_GROUP', Q_OP_GROUP_NAME = 'docApprState', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1257;
		
		update Q_TYPE_FIELDS set Q_ORDER = 40, GROUPING_KEY = 'RSK_APPR_GROUP', Q_OP_GROUP_NAME = 'textfind', MRU_NAME = null, MODAL_NAME = 'approvalFindForm' where Q_FIELD_ID = 1241;

		update Q_TYPE_FIELDS set Q_OP_GROUP_NAME = 'date', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1210;

		select @cnt = count(1) from Q_TYPE_FIELDS where Q_FIELD_ID = 1242;
		if @cnt < 1
		begin
			insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			values ('RSK', 1242, 41, 'RSK_APPR_GROUP', 'date', null, null);
		end;

		update Q_TYPE_FIELDS set Q_ORDER = 42, GROUPING_KEY = 'RSK_CLOSURE_GROUP', Q_OP_GROUP_NAME = 'tfOnly', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1243;

		update Q_TYPE_FIELDS set Q_ORDER = 43, GROUPING_KEY = 'RSK_CLOSURE_GROUP', Q_OP_GROUP_NAME = 'date', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1244;

		update Q_TYPE_FIELDS set Q_OP_GROUP_NAME = 'date', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1210;

		update Q_TYPE_FIELDS set Q_ORDER = 37, MODAL_NAME = 'approvalFindForm' where Q_FIELD_ID = 1212;

		update Q_TYPE_FIELDS set Q_ORDER = 38 where Q_FIELD_ID = 1211;

		update Q_FIELD set DISPLAY_KEY = 'TASK_RISK_IMPACT', DB_FIELD = 'RSK_TASK_PLAN.RISK_IMPACT', Q_OP_GROUP_NAME = 'rskRiskImpact' where ID = 1219;

		update Q_FIELD set DISPLAY_KEY = 'TASK_ASSIGNED_TO', DB_FIELD = 'RSK_TASK_PLAN.ASSIGN_TO', Q_OP_GROUP_NAME = 'text' where ID = 1220;

		select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 1220;
		if @cnt < 1
		begin
			insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			values ('RSK', 1220, 12, 'textfind', null, 'approvalFindForm');
		end;

		update Q_TYPE_QUICKFIELD set Q_ORDER = 13 where Q_FIELD_ID = 1246;

		select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 1219;
		if @cnt < 1
		begin
			insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			values ('RSK', 1219, 14, 'rskRiskImpact', null, null);
		end;

		update Q_TYPE_QUICKFIELD set MODAL_NAME = 'approvalFindForm' where Q_FIELD_ID = 1212;

		update Q_FIELD set DB_FIELD = 'RSK_TASK_PLAN.ASSIGN_TO', GROUPING_KEY = 'RSK_RECOMMEND_GROUP' where ID = 1215;

		update Q_FIELD set DISPLAY_KEY = 'RISK_RATIO', GROUPING_KEY = 'RSK_TASK_GROUP', DB_FIELD = 'RSK_TASK_PLAN.RISK_RATIO' where ID = 1233;

		update Q_FIELD set DISPLAY_KEY = 'RE_EVAL_RISK_RATIO', GROUPING_KEY = 'RSK_RE_EVAL_GROUP', DB_FIELD = 'RSK_TASK_PLAN.RE_EVAL_RISK_RATIO' where ID = 1237;

		update Q_FIELD set Q_OP_GROUP_NAME = 'rskSeverity', GROUPING_KEY = 'RSK_TASK_GROUP' where ID = 1240;
		
		update Q_FIELD set Q_OP_GROUP_NAME = 'rskSeverity', GROUPING_KEY = 'RSK_RE_EVAL_GROUP' where ID = 1238;

		update Q_FIELD set DISPLAY_KEY = 'LIKELIHOOD', GROUPING_KEY = 'RSK_TASK_GROUP', DB_FIELD = 'RSK_TASK_PLAN.LIKELIHOOD', Q_OP_GROUP_NAME = 'rskLikelihood' where ID = 1224;

		update Q_FIELD set DISPLAY_KEY = 'RE_EVAL_LIKELIHOOD', GROUPING_KEY = 'RSK_RE_EVAL_GROUP', DB_FIELD = 'RSK_TASK_PLAN.RE_EVAL_LIKELIHOOD', Q_OP_GROUP_NAME = 'rskLikelihood' where ID = 1235;

		update Q_FIELD set DISPLAY_KEY = 'RISK_IMPACT', GROUPING_KEY = 'RSK_TASK_GROUP', DB_FIELD = 'RSK_TASK_PLAN.RISK_IMPACT', Q_OP_GROUP_NAME = 'rskRiskImpact' where ID = 1232;

		update Q_FIELD set DISPLAY_KEY = 'RE_EVAL_RISK_IMPACT', GROUPING_KEY = 'RSK_RE_EVAL_GROUP', DB_FIELD = 'RSK_TASK_PLAN.RE_EVAL_RISK_IMPACT', Q_OP_GROUP_NAME = 'rskRiskImpact' where ID = 1236;

		update Q_FIELD set GROUPING_KEY = 'RSK_RECOMMEND_GROUP' where ID in (1218, 1217, 1226, 1213, 1214, 1222);

		update Q_TYPE_FIELDS set Q_ORDER = 44, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'text', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1229;
		update Q_TYPE_FIELDS set Q_ORDER = 45, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'rskPtAreasOfImp', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1239;
		update Q_TYPE_FIELDS set Q_ORDER = 46, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'rskSeverity', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1240;
		update Q_TYPE_FIELDS set Q_ORDER = 47, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'rskLikelihood', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1224;
		update Q_TYPE_FIELDS set Q_ORDER = 48, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'rskRiskImpact', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1232;
		update Q_TYPE_FIELDS set Q_ORDER = 49, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'number', MRU_NAME = null, MODAL_NAME = null where Q_FIELD_ID = 1233;
		update Q_TYPE_FIELDS set Q_ORDER = 51, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'textfind', MRU_NAME = null, MODAL_NAME = 'approvalFindForm' where Q_FIELD_ID = 1234;
		update Q_TYPE_FIELDS set Q_ORDER = 53, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'date', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1223;
		update Q_TYPE_FIELDS set Q_ORDER = 55, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'date', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1225;
		update Q_TYPE_FIELDS set Q_ORDER = 57, GROUPING_KEY = 'RSK_TASK_GROUP', Q_OP_GROUP_NAME = 'date', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1221;

		update Q_TYPE_FIELDS set Q_ORDER = 59, GROUPING_KEY = 'RSK_RECOMMEND_GROUP', Q_OP_GROUP_NAME = 'trueFalse', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1218;
		update Q_TYPE_FIELDS set Q_ORDER = 61, GROUPING_KEY = 'RSK_RECOMMEND_GROUP', Q_OP_GROUP_NAME = 'text', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1217;
		update Q_TYPE_FIELDS set Q_ORDER = 63, GROUPING_KEY = 'RSK_RECOMMEND_GROUP', Q_OP_GROUP_NAME = 'CAstatus', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1226;
		update Q_TYPE_FIELDS set Q_ORDER = 65, GROUPING_KEY = 'RSK_RECOMMEND_GROUP', Q_OP_GROUP_NAME = 'text', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1213;
		update Q_TYPE_FIELDS set Q_ORDER = 67, GROUPING_KEY = 'RSK_RECOMMEND_GROUP', Q_OP_GROUP_NAME = 'textfind', MRU_NAME = null, MODAL_NAME = 'approvalFindForm'  where Q_FIELD_ID = 1215;
		update Q_TYPE_FIELDS set Q_ORDER = 69, GROUPING_KEY = 'RSK_RECOMMEND_GROUP', Q_OP_GROUP_NAME = 'date', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1214;
		update Q_TYPE_FIELDS set Q_ORDER = 71, GROUPING_KEY = 'RSK_RECOMMEND_GROUP', Q_OP_GROUP_NAME = 'date', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1222;

		update Q_TYPE_FIELDS set Q_ORDER = 73, GROUPING_KEY = 'RSK_RE_EVAL_GROUP', Q_OP_GROUP_NAME = 'rskSeverity', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1238;
		update Q_TYPE_FIELDS set Q_ORDER = 75, GROUPING_KEY = 'RSK_RE_EVAL_GROUP', Q_OP_GROUP_NAME = 'rskLikelihood', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1235;
		update Q_TYPE_FIELDS set Q_ORDER = 77, GROUPING_KEY = 'RSK_RE_EVAL_GROUP', Q_OP_GROUP_NAME = 'rskRiskImpact', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1236;
		update Q_TYPE_FIELDS set Q_ORDER = 79, GROUPING_KEY = 'RSK_RE_EVAL_GROUP', Q_OP_GROUP_NAME = 'number', MRU_NAME = null, MODAL_NAME = null  where Q_FIELD_ID = 1237;
		
		select @cnt = count(1) from Q_OP_GROUP where "NAME" = 'rskPtAreasOfImp';
		if @cnt < 1
		begin
			insert into Q_OP_GROUP ("NAME", QUERY)
			values ('rskPtAreasOfImp', 'select POT_AREA_OF_IMPACT_NAME as "VAL" from RSK_POT_AREA_OF_IMPACT where R_STATUS = ''A'' and BUSINESS_UNIT in ( :buList )');
		end;

		SET @qOpId = 428;

		select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        begin
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'rskPtAreasOfImp', '(col is null or col = '''')', 'text', 'F');
        end;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        begin
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskPtAreasOfImp', 'col in (snip)', 'choicemulti', 'T');
        end;

		select @cnt = count(1) from Q_OP_GROUP where "NAME" = 'rskSeverity';
		if @cnt < 1
		begin
			insert into Q_OP_GROUP ("NAME", QUERY) values ('rskSeverity', NULL);
		end;

        SET @qOpId = @qOpId + 1;

		select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'rskSeverity', '(col is null or col = '''')', 'text', 'F');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskSeverity', 'col in (snip)', 'choicemulti', 'T');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Acceptable';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 1, 'Acceptable', 'ACCEPTABLE');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Tolerable';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 2, 'Tolerable', 'TOLERABLE');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Undesirable';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 3, 'Undesirable', 'UNDESIRABLE');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Intolerable';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 4, 'Intolerable', 'INTOLERABLE');
        End;

		select @cnt = count(1) from Q_OP_GROUP where "NAME" = 'rskLikelihood';
		if @cnt < 1
		begin
			insert into Q_OP_GROUP ("NAME", QUERY) values ('rskLikelihood', NULL);
		end;

		SET @qOpId = @qOpId + 1;

		select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'rskLikelihood', '(col is null or col = '''')', 'text', 'F');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskLikelihood', 'col in (snip)', 'choicemulti', 'T');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Rare';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 1, 'Rare', 'RARE');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Improbable';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 2, 'Improbable', 'IMPROBABLE');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Possible';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 3, 'Possible', 'POSSIBLE');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Probable';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 4, 'Probable', 'PROBABLE');
        End;

		select @cnt = count(1) from Q_OP_GROUP where "NAME" = 'rskRiskImpact';
		if @cnt < 1
		begin
			insert into Q_OP_GROUP ("NAME", QUERY) values ('rskRiskImpact', NULL);
		end;

		SET @qOpId = @qOpId + 1;

		select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'rskRiskImpact', '(col is null or col = '''')', 'text', 'F');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskRiskImpact', 'col in (snip)', 'choicemulti', 'T');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Low';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 1, 'Low', 'LOW');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Medium';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 2, 'Medium', 'MEDIUM');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'High';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 3, 'High', 'HIGH');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Extreme';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 4, 'Extreme', 'EXTREME');
        End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
