/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/08/2021
   versions: 10.0.0.16
      issue: TWJ-4577
       desc: Add and update query builder items for APQ module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currId int
DECLARE @qOpId int
select @filename = 'm210408b'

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


    -- Updating rows --


    DELETE FROM Q_FIELD WHERE ID = 934;

    DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 934;

    UPDATE Q_FIELD SET GROUPING_KEY = 'APQ_PROCESS_GROUP' WHERE ID = 914;

    UPDATE Q_FIELD SET GROUPING_KEY = 'APQ_PROCESS_GROUP' WHERE ID = 935;

    UPDATE Q_FIELD SET GROUPING_KEY = 'APQ_PROCESS_GROUP' WHERE ID = 936;

    UPDATE Q_FIELD SET GROUPING_KEY = 'APQ_PROCESS_GROUP' WHERE ID = 937;

    UPDATE Q_FIELD SET GROUPING_KEY = 'APQ_TASK_GROUP' WHERE ID = 937;

    UPDATE Q_FIELD SET GROUPING_KEY = 'APQ_PROCESS_GROUP' WHERE ID = 951;

    UPDATE Q_FIELD SET GROUPING_KEY = 'APQ_TASK_GROUP' WHERE ID = 955;

    UPDATE Q_TYPE_FIELDS SET GROUPING_KEY = 'APQ_PROCESS_GROUP', Q_ORDER = 37 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 914;

    UPDATE Q_TYPE_FIELDS SET GROUPING_KEY = 'APQ_PROCESS_GROUP', Q_ORDER = 41 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 935;

    UPDATE Q_TYPE_FIELDS SET GROUPING_KEY = 'APQ_PROCESS_GROUP', Q_ORDER = 42 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 936;

    UPDATE Q_TYPE_FIELDS SET GROUPING_KEY = 'APQ_PROCESS_GROUP', Q_ORDER = 43 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 937;

    UPDATE Q_TYPE_FIELDS SET GROUPING_KEY = 'APQ_TASK_GROUP', Q_ORDER = 55 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 955;

    UPDATE Q_TYPE_FIELDS SET Q_ORDER = 58 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 944;

    UPDATE Q_TYPE_FIELDS SET Q_ORDER = 59 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 945;

    UPDATE Q_TYPE_FIELDS SET Q_ORDER = 60 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 946;

    UPDATE Q_TYPE_FIELDS SET Q_ORDER = 61 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 947;

    UPDATE Q_TYPE_FIELDS SET Q_ORDER = 62 WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = 948;

    UPDATE Q_JOIN SET JOIN_TEXT = 'JOIN APQ_TASK_PLAN ON APQ_RECORD.APQSN = APQ_TASK_PLAN.APQSN AND APQ_RECORD.BUSINESS_UNIT = APQ_TASK_PLAN.BUSINESS_UNIT' WHERE Q_TYPE = 'APQ' AND JOIN_TABLE = 'APQ_TASK_PLAN';



    -- Adding Rows - 



    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = 955;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', 955, 10, 'text');
    END;





    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = 951;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', 951, 40, 'APQ_PROCESS_GROUP', 'text');
    END;

    


    SET @currId = 1028;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'DUE_DATE', 'APQ_PROCESS_GROUP', 'date', 'APQ_RECORD.DUE_DATE', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 38, 'APQ_PROCESS_GROUP', 'date');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'DATE_EXTENDED', 'APQ_PROCESS_GROUP', 'date', 'APQ_TASK_PLAN.DATE_EXTENDED', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 39, 'APQ_PROCESS_GROUP', 'date');
    END;

  


  
    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'SCHEDULE_STATUS', 'APQ_PROCESS_GROUP', 'apqScheduleStatus', 'APQ_RECORD.SCHEDULE_STATUS', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 44, 'APQ_PROCESS_GROUP', 'apqScheduleStatus');
    END;

    select @cnt = count(1) from Q_OP_GROUP where name = 'apqScheduleStatus';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('apqScheduleStatus', NULL);
    End;

    SET @qOpId = 336;

    select @cnt = count(1) from Q_OPERATION where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES (@qOpId, 'WHICH_IS_BLANK', 'apqScheduleStatus', '(col is null or col = '''')', 'text', 'F');
    End;

    SET @qOpId = @qOpId + 1;

    select @cnt = count(1) from q_operation where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'apqScheduleStatus', 'col in (snip)', 'choicemulti', 'T');
    End;

    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Green';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (@qOpId, 1, 'Green', 'GREEN');
    End;

    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Yellow';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (@qOpId, 2, 'Yellow', 'YELLOW');
    End;

    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Red';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (@qOpId, 3, 'Red', 'RED');
    End;

    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Suspended';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (@qOpId, 4, 'Suspended', 'SUSPENDED');
    End;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 9, 'apqScheduleStatus');
    END;        




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'PERCENT_COMPLETE', 'APQ_TASK_GROUP', 'number', 'APQ_TASK_PLAN.PERCENT_COMPLETE', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 45, 'APQ_TASK_GROUP', 'number');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'COMPLETED_BY', 'APQ_TASK_GROUP', 'text', 'APQ_TASK_PLAN.COMPLETED_BY', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 46, 'APQ_TASK_GROUP', 'text');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'DATE_ACTION_DUE', 'APQ_TASK_GROUP', 'date', 'APQ_TASK_PLAN.DATE_ACTION_DUE', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 47, 'APQ_TASK_GROUP', 'date');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'DATE_COMPLETED', 'APQ_TASK_GROUP', 'date', 'APQ_TASK_PLAN.DATE_COMPLETED', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 48, 'APQ_TASK_GROUP', 'date');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'DATE_EXTENDED', 'APQ_TASK_GROUP', 'date', 'APQ_TASK_PLAN.DATE_EXTENDED', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 49, 'APQ_TASK_GROUP', 'date');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'NEXT_ESC_DATE', 'APQ_TASK_GROUP', 'date', 'APQ_TASK_PLAN.NEXT_ESC_DATE', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 50, 'APQ_TASK_GROUP', 'date');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'EXTENDED_BY', 'APQ_TASK_GROUP', 'text', 'APQ_TASK_PLAN.EXTENDED_BY', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 51, 'APQ_TASK_GROUP', 'text');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'LAST_ESC_ID', 'APQ_TASK_GROUP', 'text', 'APQ_TASK_PLAN.LAST_ESC_LOGINID', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 52, 'APQ_TASK_GROUP', 'text');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'RISK_ASSESSMENT_LEVEL', 'APQ_TASK_GROUP', 'apqRiskLevel', 'APQ_TASK_PLAN.RISK_ASSESSMENT_LEVEL', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 53, 'APQ_TASK_GROUP', 'apqRiskLevel');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'SCHEDULED_START_DATE', 'APQ_TASK_GROUP', 'date', 'APQ_TASK_PLAN.SCHEDULED_START_DATE', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 54, 'APQ_TASK_GROUP', 'date');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'TASK_CODE', 'APQ_TASK_GROUP', 'text', 'APQ_TASK_PLAN.TASK_CODE', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 56, 'APQ_TASK_GROUP', 'text');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'TASK_CODE', 'APQ_TASK_GROUP', 'text', 'APQ_TASK_PLAN.TASK_CODE', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 56, 'APQ_TASK_GROUP', 'text');
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 13, 'text');
    END;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'TASK_SCHEDULE_STATUS', 'apqTskScheduleStatus', 'APQ_TASK_PLAN.SCHEDULE_STATUS', 'F');
    END;

    select @cnt = count(1) from Q_OP_GROUP where name = 'apqTskScheduleStatus';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('apqTskScheduleStatus', NULL);
    End;

    SET @qOpId = @qOpId + 1;

    select @cnt = count(1) from Q_OPERATION where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES (@qOpId, 'WHICH_IS_BLANK', 'apqTskScheduleStatus', '(col is null or col = '''')', 'text', 'F');
    End;

    SET @qOpId = @qOpId + 1;

    select @cnt = count(1) from q_operation where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'apqTskScheduleStatus', 'col in (snip)', 'choicemulti', 'T');
    End;

    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (@qOpId, 1, '', '');
    End;

    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Pending';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (@qOpId, 2, 'Pending', 'PENDING');
    End;

    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'Late';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (@qOpId, 3, 'Late', 'LATE');
    End;




    SET @currId = @currId + 1;

    select @cnt = count(1) from Q_FIELD where ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(@currId, 'TASK_DATE_ACTION_DUE', 'date', 'APQ_TASK_PLAN.DATE_ACTION_DUE', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = @currId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', @currId, 11, 'date');
    END;     



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go