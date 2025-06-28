/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/20/2022
   versions: 10.0.0.16
      issue: TWJ-7386
       desc: Add Date Revised and Revised By for all screens separately in NC query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currQFieldId int
DECLARE @currQbOrderId int
select @filename = 'm220120c'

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
    SET @currQFieldId = 1327;
    SET @currQbOrderId = 169;

    -- inserting Date Revised - New
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_REVISED_NEW', 'NC_LINE_GROUP', 'date', 'NONCONFORM_HIST.DATE_MODIFIED', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'date', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Date Revised - WPD
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_REVISED_WPD', 'NC_LINE_GROUP', 'date', 'NCLINE_HIST.NDATE', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'date', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Date Revised - WD
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_REVISED_WD', 'NC_LINE_GROUP', 'date', 'NCLINE_D_HIST.NDATE', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'date', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Date Revised - WCA
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_REVISED_WCA', 'NC_LINE_GROUP', 'date', 'NCLINE_C_HIST.NDATE', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'date', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Date Revised - WCL
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_REVISED_WCL', 'NC_LINE_GROUP', 'date', 'NCLINE_CLS_HIST.NDATE', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'date', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Date Revised - Task Plan
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_REVISED_TASK_PLAN', 'NC_LINE_GROUP', 'date', 'NC_TASK_PLAN_HIST.DATE_MODIFIED', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'date', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Revised By - New
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'REVISED_BY_NEW', 'NC_LINE_GROUP', 'text', 'NONCONFORM_HIST.WHO_MODIFIED', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'text', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Revised By - WPD
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'REVISED_BY_WPD', 'NC_LINE_GROUP', 'text', 'NCLINE_HIST.LOGINID', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'text', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Revised By - WD
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'REVISED_BY_WD', 'NC_LINE_GROUP', 'text', 'NCLINE_D_HIST.LOGINID', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'text', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Revised By - WCA
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'REVISED_BY_WCA', 'NC_LINE_GROUP', 'text', 'NCLINE_C_HIST.LOGINID', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'text', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Revised By - WCL
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'REVISED_BY_WCL', 'NC_LINE_GROUP', 'text', 'NCLINE_CLS_HIST.LOGINID', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'text', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- inserting Revised By - Task Plan
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'REVISED_BY_TASK_PLAN', 'NC_LINE_GROUP', 'text', 'NC_TASK_PLAN_HIST.WHO_MODIFIED', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', @currQFieldId, @currQbOrderId, 'text', NULL, NULL);      
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- insert q_join for nonconform_hist
    select @cnt = count(1) from q_join where join_table = 'NONCONFORM_HIST' and q_type = 'NC' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values
			('NONCONFORM_HIST', 'NC', 'LEFT JOIN NONCONFORM_HIST ON NONCONFORM_HIST.NCSN = NONCONFORM.NCSN AND NONCONFORM_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
	End;


    -- insert q_join for ncline_hist
    select @cnt = count(1) from q_join where join_table = 'NCLINE_HIST' and q_type = 'NC' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values
			('NCLINE_HIST', 'NC', 'LEFT JOIN NCLINE_HIST ON NCLINE_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
	End;


    -- insert q_join for NCLINE_D_HIST
    select @cnt = count(1) from q_join where join_table = 'NCLINE_D_HIST' and q_type = 'NC' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values
			('NCLINE_D_HIST', 'NC', 'LEFT JOIN NCLINE_D_HIST ON NCLINE_D_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_D_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
	End;


    -- insert q_join for NCLINE_C_HIST
    select @cnt = count(1) from q_join where join_table = 'NCLINE_C_HIST' and q_type = 'NC' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values
			('NCLINE_C_HIST', 'NC', 'LEFT JOIN NCLINE_C_HIST ON NCLINE_C_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_C_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
	End;


    -- insert q_join for NCLINE_CLS_HIST
    select @cnt = count(1) from q_join where join_table = 'NCLINE_CLS_HIST' and q_type = 'NC' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values
			('NCLINE_CLS_HIST', 'NC', 'LEFT JOIN NCLINE_CLS_HIST ON NCLINE_CLS_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_CLS_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
	End;


    -- insert q_join for NC_TASK_PLAN_HIST
    select @cnt = count(1) from q_join where join_table = 'NC_TASK_PLAN_HIST' and q_type = 'NC' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values
			('NC_TASK_PLAN_HIST', 'NC', 'LEFT JOIN NC_TASK_PLAN_HIST ON NC_TASK_PLAN_HIST.NCSN = NONCONFORM.NCSN AND NC_TASK_PLAN_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
	End;

    -- delete previous entries
    delete from Q_TYPE_FIELDS where Q_TYPE = 'NC' and Q_FIELD_ID in (243, 249);
    delete from Q_FIELD where ID in (243, 249);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
