/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: mm/dd/2020
   versions: 10.0.0.15
      issue: TWJ-1750
       desc: Add query builder items for APQ module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currId int
DECLARE @qOpId int
select @filename = 'm200911a'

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
        @currId = 911;
        @qOpId = 328;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ALTERNATE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.ALTERNATE', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('APQ', @currId, 1);
        END;  



        @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APQ_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQNUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('APQ', @currId, 2);
        END;       

        

        @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APQ_STATUS', 'APQ_INFO_GROUP', 'apqStatus', 'APQ_RECORD.APQ_STATUS', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('APQ', @currId, 3);
        END;       

        

        @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APQ_TYPE', 'APQ_INFO_GROUP', 'apqType', 'APQ_RECORD.APQ_TYPE', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('APQ', @currId, 4);
        END;       

        


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go