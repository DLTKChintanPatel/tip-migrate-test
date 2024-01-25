/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 29/09/2020
   versions: 10.0.0.15
   issue: TWJ-944
   desc: ADD Contract, Project Priority Rating, Priority Sequence and Host Work Order Priority to SFE query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200929d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
        
        select @cnt = count(1) from Q_FIELD where ID = 952;
		if @cnt < 1
		BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (952, 'HOST_WORK_ORDER_PRIORITY', 'SFE_WO_GROUP', 'number', 'G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY', 'F');
		END;

        select @cnt = count(1) from Q_FIELD where ID = 953;
		if @cnt < 1
		BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (953, 'PRIORITY_SEQUENCE', 'SFE_WO_GROUP', 'number', 'SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE', 'F');
		END;

         select @cnt = count(1) from Q_FIELD where ID = 954;
		if @cnt < 1
		BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (954, 'PRIORITY_RATING', 'SFE_WO_GROUP', 'text', 'G_PROJECT.PRIORITY_RATING', 'F');
		END;
        
        select @cnt = count(1) from q_type_fields where Q_FIELD_ID = 952 and q_type = 'SFE_WO';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_WO', 952, 280, 'SFE_WO_GROUP', 'number');
        END;

        select @cnt = count(1) from q_type_fields where Q_FIELD_ID = 953 and q_type = 'SFE_WO';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_WO', 953, 290, 'SFE_WO_GROUP', 'number');
        END;

        select @cnt = count(1) from q_type_fields where Q_FIELD_ID = 954 and q_type = 'SFE_WO';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_WO', 954, 300, 'SFE_WO_GROUP', 'text');
        END;

        select @cnt = count(1) from q_type_fields where Q_FIELD_ID = 171 and q_type = 'SFE_TI';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_TI', 171, 230, 'SFE_WO_GROUP', 'text');
        END;

        select @cnt = count(1) from q_type_fields where Q_FIELD_ID = 952 and q_type = 'SFE_TI';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_TI', 952, 240, 'SFE_WO_GROUP', 'number');
        END;

        select @cnt = count(1) from q_type_fields where Q_FIELD_ID = 953 and q_type = 'SFE_TI';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_TI', 953, 250, 'SFE_WO_GROUP', 'number');
        END;

        select @cnt = count(1) from q_type_fields where Q_FIELD_ID = 954 and q_type = 'SFE_TI';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_TI', 954, 260, 'SFE_WO_GROUP', 'text');
        END;

        select @cnt = count(1) from q_join where join_table = 'G_PROJECT' and q_type = 'SFE_TI' and join_level = 1;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('G_PROJECT', 'SFE_TI', 1, 'JOIN G_PROJECT ON G_PROJECT.PROJECT = G_WORK_ORDERS.PROJECT AND G_PROJECT.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT');
        End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
